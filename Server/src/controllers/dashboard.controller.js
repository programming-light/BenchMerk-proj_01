const mongoose = require('mongoose');
const User = require("../schemas/userSchema");
const Service = require("../schemas/serviceSchema");
const Project = require("../schemas/projectSchema");
const Attendee = require('../schemas/attendanceSchema');

// Function to calculate date ranges
const getDateRange = (rangeType) => {
    const now = new Date();
    let startDate;
    let endDate = now;

    switch (rangeType) {
        case 'today':
            startDate = new Date(now.setHours(0, 0, 0, 0));
            endDate = new Date(now.setHours(23, 59, 59, 999));
            break;
        case 'this_week':
            const startOfWeek = now.getDate() - now.getDay() + (now.getDay() === 0 ? -6 : 1);
            startDate = new Date(now.setDate(startOfWeek));
            endDate = new Date(now.setDate(startOfWeek + 6));
            break;
        case 'this_month':
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
            break;
        case 'last_3_months':
            startDate = new Date(now.setMonth(now.getMonth() - 3));
            endDate = now;
            break;
        case 'this_year':
            startDate = new Date(now.getFullYear(), 0, 1);
            endDate = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
            break;
        default:
            // Custom date range
            startDate = new Date(rangeType.startDate || 0);
            endDate = new Date(rangeType.endDate || now);
            break;
    }

    return { startDate, endDate };
};

// Aggregation Pipeline Function
const getDashboardData = async (req, res) => {
    try {
        // Extract date range from request query
        const rangeType = req.query.range || 'all'; // Default to 'all' to show entire database
        const { startDate, endDate } = rangeType !== 'all' ? getDateRange(rangeType) : { startDate: null, endDate: null };

        // Users Aggregation Pipeline
        const usersPipeline = [
            {
                $match: startDate && endDate ? { createdAt: { $gte: startDate, $lte: endDate } } : {}
            },
            {
                $facet: {
                    totalCount: [{ $count: "total" }],
                    statusCounts: [
                        {
                            $group: {
                                _id: null,
                                activeCount: {
                                    $sum: {
                                        $cond: [{ $eq: ["$status", "active"] }, 1, 0]
                                    }
                                },
                                inactiveCount: {
                                    $sum: {
                                        $cond: [{ $eq: ["$status", "inactive"] }, 1, 0]
                                    }
                                }
                            }
                        }
                    ]
                }
            }
        ];

        const usersData = await User.aggregate(usersPipeline);

        // Services Aggregation Pipeline
        const servicesPipeline = [
            {
                $match: startDate && endDate ? { createdAt: { $gte: startDate, $lte: endDate } } : {}
            },
            {
                $facet: {
                    totalCount: [{ $count: "total" }],
                }
            }
        ];

        const servicesData = await Service.aggregate(servicesPipeline);

        // Projects Aggregation Pipeline
        const projectsPipeline = [
            {
                $match: {
                    ...(startDate && endDate ? {
                        createdAt: { $gte: startDate, $lte: endDate }
                    } : {})
                }
            },
            {
                $facet: {
                    totalCount: [{ $count: "total" }],
                    recent: [
                        { $sort: { createdAt: -1 } },
                        { $limit: 5 }
                    ],
                    statusCounts: [
                        {
                            $group: {
                                _id: null,
                                completedCount: {
                                    $sum: {
                                        $cond: [{ $eq: ["$settings.project_status", "Completed"] }, 1, 0]
                                    }
                                },
                                underConstructionCount: {
                                    $sum: {
                                        $cond: [{ $eq: ["$settings.project_status", "Under Construction"] }, 1, 0]
                                    }
                                },
                                upcomingCount: {
                                    $sum: {
                                        $cond: [{ $eq: ["$settings.project_status", "Upcoming Project"] }, 1, 0]
                                    }
                                },
                                pendingCount: {
                                    $sum: {
                                        $cond: [{ $eq: ["$settings.status", "pending"] }, 1, 0]
                                    }
                                },
                                publishedCount: {
                                    $sum: {
                                        $cond: [{ $eq: ["$settings.status", "publish"] }, 1, 0]
                                    }
                                }
                            }
                        }
                    ]
                }
            }
        ];

        const projectsData = await Project.aggregate(projectsPipeline);

        // Leaderboard Pipeline
        const contributorPipeline = [
            {
                $addFields: {
                    contributors: {
                        $map: {
                            input: "$contributors",
                            as: "contributor",
                            in: { $toObjectId: "$$contributor" }
                        }
                    }
                }
            },
            { $unwind: "$contributors" },
            {
                $lookup: {
                    from: "attendances",
                    let: { contributorId: "$contributors" },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $or: [
                                        { $in: ["$$contributorId", "$presents.user_id"] },
                                        { $in: ["$$contributorId", "$absents"] }
                                    ]
                                }
                            }
                        },
                        {
                            $project: {
                                _id: 0,
                                presentCount: {
                                    $size: {
                                        $filter: {
                                            input: "$presents",
                                            as: "present",
                                            cond: { $eq: ["$$present.user_id", "$$contributorId"] }
                                        }
                                    }
                                },
                                absentCount: {
                                    $size: {
                                        $filter: {
                                            input: "$absents",
                                            as: "absent",
                                            cond: { $eq: ["$$absent", "$$contributorId"] }
                                        }
                                    }
                                }
                            }
                        }
                    ],
                    as: "attendanceData"
                }
            },
            {
                $group: {
                    _id: "$contributors",
                    totalProjects: { $sum: 1 },
                    lastCompletedDate: { $max: "$about_project.year_completed" },
                    lastCompletedProject: {
                        $first: {
                            $cond: {
                                if: { $eq: ["$about_project.year_completed", { $max: "$about_project.year_completed" }] },
                                then: {
                                    id: "$_id",
                                    name: "$project_name"
                                },
                                else: null
                            }
                        }
                    },
                    totalPresentDay: { $sum: { $sum: "$attendanceData.presentCount" } },
                    totalAbsentsDay: { $sum: { $sum: "$attendanceData.absentCount" } }
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "contributorDetails"
                }
            },
            { $unwind: "$contributorDetails" },
            {
                $match: {
                    "contributorDetails.status": "active",
                    "contributorDetails.job": { $exists: true, $ne: null }
                }
            },
            {
                $setWindowFields: {
                    partitionBy: null,
                    sortBy: { totalProjects: -1 }, // Sort only by totalProjects for the initial rank
                    output: {
                        rank: { $rank: {} }
                    }
                }
            },
            {
                $sort: { rank: 1, totalPresentDay: -1 } // Then sort by rank and totalPresentDay for tie-breaking
            },
            {
                $project: {
                    _id: 0,
                    rank: 1,
                    name: "$contributorDetails.name",
                    image: "$contributorDetails.avatar",
                    designation: "$contributorDetails.job",
                    totalProjects: 1,
                    lastCompletedDate: 1,
                    lastCompletedProject: {
                        id: "$lastCompletedProject.id",
                        name: "$lastCompletedProject.name"
                    },
                    totalPresentDay: 1,
                    totalAbsentsDay: 1
                }
            },
            { $limit: 10 } // Adjust limit as needed
        ];




        const contributor = await Project.aggregate(contributorPipeline);
        const topContributor = contributor[0] || {};
        console.log("🚀 ~ getDashboardData ~ topContributor:", topContributor);


        // Attendees Aggregation Pipeline
        const attendeesPipeline = [
            {
                $facet: {
                    // Today's presents and absents count
                    today: [
                        {
                            $match: {
                                date: new Date().toISOString().split('T')[0] // Today's date in 'YYYY-MM-DD' format
                            }
                        },
                        {
                            $group: {
                                _id: null,
                                presents: { $sum: { $size: "$presents" } },
                                absents: { $sum: { $size: "$absents" } }
                            }
                        }
                    ],
                    // This month's presents and absents count
                    thisMonth: [
                        {
                            $match: {
                                date: {
                                    $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
                                    $lte: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).toISOString().split('T')[0]
                                }
                            }
                        },
                        {
                            $group: {
                                _id: null,
                                totalPresents: { $sum: { $size: "$presents" } },
                                totalAbsents: { $sum: { $size: "$absents" } },
                                count: { $sum: 1 } // Count of total days in the month
                            }
                        },
                        {
                            $project: {
                                averagePresents: { $divide: ["$totalPresents", "$count"] },
                                averageAbsents: { $divide: ["$totalAbsents", "$count"] }
                            }
                        }
                    ],
                    // Top 5 earliest entries for today
                    top5FirstEntry: [
                        {
                            $match: {
                                date: new Date().toISOString().split('T')[0] // Today's date in 'YYYY-MM-DD' format
                            }
                        },
                        { $unwind: "$presents" },
                        { $sort: { "presents.entry_time": -1 } },
                        { $limit: 5 },
                        {
                            $lookup: {
                                from: "users",
                                localField: "presents.user_id",
                                foreignField: "_id",
                                as: "userDetails"
                            }
                        },
                        { $unwind: "$userDetails" },
                        {
                            $project: {
                                user_id: "$presents.user_id",
                                entry_time: "$presents.entry_time",
                                name: "$userDetails.name",
                                avatar: "$userDetails.avatar",
                                job: "$userDetails.job"
                            }
                        }
                    ]
                }
            }
        ];

        const attendeesData = await Attendee.aggregate(attendeesPipeline);

        const todayAttendance = attendeesData[0].today[0] || {};
        const thisMonthAttendance = attendeesData[0].thisMonth[0] || {};

        const dashboardData = {
            totalUsers: usersData[0].totalCount[0]?.total || 0,
            totalServices: servicesData[0].totalCount[0]?.total || 0,
            totalProjects: projectsData[0].totalCount[0]?.total || 0,
            totalAttendees: todayAttendance.presents || 0,
            absentAttendees: todayAttendance.absents || 0,
            monthAvgPresents: thisMonthAttendance.averagePresents || 0,
            monthAvgAbsents: thisMonthAttendance.averageAbsents || 0,
            users: usersData[0].statusCounts[0] || {},
            projects: projectsData[0].statusCounts[0] || {},
            recentUsers: usersData[0].recent,
            recentProjects: projectsData[0].recent,
            topContributor,
            top5FirstEntry: attendeesData[0].top5FirstEntry || [] // Added top 5 earliest entries
        };

        res.json(dashboardData);
    } catch (error) {
        console.error("Error fetching dashboard data:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = { getDashboardData };
