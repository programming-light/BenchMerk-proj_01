const {check, validationResult} = require('express-validator')
const registerValidate = [
    check('name').isString().notEmpty().withMessage('Name is required').trim(),
    check('email').isEmail().withMessage('Invalid email').trim().normalizeEmail(),
    check('password').isString().notEmpty().withMessage('Password is required').isStrongPassword().withMessage('Password must be 8+ characters and include lowercase, uppercase, special character, and number'),
    check('status').isString().optional({ nullable: true }),
    check('role').isString().optional({ nullable: true }),
    check('number').isNumeric().optional({ nullable: true }),
    check('biography').isString().optional({ nullable: true }),
    check('passingYear').isNumeric().optional({ nullable: true }),
    check('profilePicture').isString().optional({ nullable: true }),
    check('tempPassword').isString().optional({ nullable: true }),
  ];


  const registerValidationHandler = (req,res,next)=>{
    const errors = validationResult(req)
    const mappedErrors = errors.mapped()

    if(Object.keys(mappedErrors).length === 0){
next()
    }else{
 res.status(500).json({
    errors:mappedErrors
 })
    }
  }
  module.exports={
    registerValidate,
    registerValidationHandler
  }