import './App.css'
import { Formik ,Field,Form,ErrorMessage } from 'formik'
import * as Yup from "yup";

function App() {


  return (
    <div className='contain'>
      <Formik
      initialValues={{
        name:"",
        address:"",
        mobile:"",
        email:"",
        gender:"",
        date:"",
        course:""
      }}
      //  onSubmit={(values, { setSubmitting }) => {
         
      //      alert(JSON.stringify(values, null, 2));
      //      setSubmitting(false);
         
      //  }}

  validationSchema={Yup.object({
    name:Yup.string().required("Name should not be empty."),
    address:Yup.string().required("Address should not be empty."),
    mobile:Yup.string().required("Enter your phone no."),
    email:Yup.string().email("Invalid email address").required("Please enter your email address"),
    gender:Yup.string().required("Please specify your gender."),
    date:Yup.string().required("Please enter your date of birth "),
    course:Yup.string().oneOf(["bio","cs","comm","hum"],"Invalid course").required("Please select a course")
  })}


       onSubmit={(values, { setSubmitting }) => {
         setTimeout(() => {
           alert(JSON.stringify(values, null, 2));
           setSubmitting(false);
         }, 400);
       }}

      >
        <Form>
          <h1 className='text-center text-light fs-1 '>Admission form</h1>
        <div className='row w-100 '>
          <div className='col-4'></div>
          <div className='col-4 border rounded bg-light shadow-lg'>
            <div>
          {/* <form className='my-2'> */}
            <div>
              <label htmlFor="">Name</label>
              <Field type="text" className='form-control' name="name"/>
              <ErrorMessage  component="label" className="text-danger" name='name' />
            </div>
  
            <div>
              <label htmlFor="">Address</label>
             <Field as="textarea" className='form-control ' name="address" id=""></Field>
              <ErrorMessage  component="label" className="text-danger" name='address' />
            </div>
  
            <div>
              <label htmlFor="">Mobile No</label>
              <Field type="text" className='form-control ' name="mobile"/>
               <ErrorMessage  component="label" className="text-danger" name='mobile' />
            </div>
            
            <div>
              <label htmlFor="">E-mail</label>
              <Field type="email" className='form-control 'name="email" />
               <ErrorMessage  component="label" className="text-danger" name='email' />
            </div>  

           
              <label htmlFor="">Gender</label>
             
  
             <div className='d-flex justify-content-evenly align-items-center'>
               <label>
                <Field type="radio" name="gender" value="male"/>Male
               </label>
               <label>
                <Field type="radio" name="gender" value="female"/>Female
               </label>
               <label>
                <Field type="radio" name="gender" value="others"/>Others
               </label>
             </div>
             <div>    <ErrorMessage  component="div" className="text-danger" name='gender' /></div>
       
              
           
  
            <div>
              <label htmlFor="">Date of Birth</label>
              <Field type="date" className='form-control mt-2' name="date" />
              <ErrorMessage  component="label" className="text-danger" name='date' />
            </div>
  
            <label htmlFor="">Course</label>
  
           <div>
              <Field as="select" name="course" id="" className='form-control my-2'>
                <option value="" selected hidden>Select your course</option>
                <option value="bio">Biology</option>
                <option value="cs">Computer Science</option>
                <option value="comm">Commerce</option>
                <option value="hum">Humanities</option>
              </Field>
               <ErrorMessage  component="label" className="text-danger" name='course' />
           </div>
        
  
            <div className='d-flex my-3'>
              <button className='form-control me-2 btn btn-outline-warning text-dark' type='reset'>Cancel</button>
               <button className='form-control btn btn-success ' type='submit'>Register</button>
            </div>
  
          {/* </form> */}
        
          </div>
          <div className='col-4'></div>
        </div>
        
        </div>
        </Form>
      </Formik>
    
    </div>
    
  )
}

export default App
