const mongoose = require('mongoose');
const User = require("../schemas/userSchema");
const Service = require("../schemas/serviceSchema");
const Project = require("../schemas/projectSchema");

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
        console.log("🚀 ~ getDashboardData ~ rangeType:", startDate)

        // Users Aggregation Pipeline
        const usersPipeline = [
            {
                $match: startDate && endDate ? { createdAt: { $gte: startDate, $lte: endDate } } : {}
            },
            {
                $facet: {
                    totalCount: [{ $count: "total" }],
                    recent: [
                        { $sort: { createdAt: -1 } },
                        { $limit: 5 },
                        { $project: { password: 0, tempPassword: 0 } } // Exclude sensitive fields
                    ],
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
        const leaderboardPipeline = [
            {
                $match: {
                    ...(startDate && endDate ? { createdAt: { $gte: startDate, $lte: endDate } } : {})
                }
            },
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
                    }
                }
            },
            { $sort: { totalProjects: -1, lastCompletedDate: -1 } },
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
                $setWindowFields: {
                    partitionBy: null,
                    sortBy: { totalProjects: -1 },
                    output: {
                        rank: { $rank: {} }
                    }
                }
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
                    }
                }
            }
        ];



        const leaderboard = await Project.aggregate(leaderboardPipeline);
        const topContributor = leaderboard[0] || {};

        // Aggregate the final dashboard data
        const dashboardData = {
            users: {
                count: usersData[0].totalCount[0]?.total || 0,
                recent: usersData[0].recent,
                activeCount: usersData[0].statusCounts[0]?.activeCount || 0,
                inactiveCount: usersData[0].statusCounts[0]?.inactiveCount || 0,
            },
            services: { count: servicesData[0].totalCount[0]?.total || 0 },
            projects: {
                count: projectsData[0].totalCount[0]?.total || 0,
                recent: projectsData[0].recent,
                completedCount: projectsData[0].statusCounts[0]?.completedCount || 0,
                underConstructionCount: projectsData[0].statusCounts[0]?.underConstructionCount || 0,
                upcomingCount: projectsData[0].statusCounts[0]?.upcomingCount || 0,
                pendingCount: projectsData[0].statusCounts[0]?.pendingCount || 0,
                publishedCount: projectsData[0].statusCounts[0]?.publishedCount || 0,
            },
            topContributor: topContributor,
            leaderboard: leaderboard // Include the entire leaderboard
        };

        res.status(200).json(dashboardData);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch dashboard data', details: error.message });
    }
};

module.exports = {
    getDashboardData,
};
