import { useContext } from 'react'
import { FcGoogle } from 'react-icons/fc'
import { AuthContext } from '../../Provider/AuthProvider'



function SignInBtn() {

const {handleSignInBtn,user}=useContext(AuthContext)
// console.log(user)


  

  return (
    <>
    <div onClick={()=>handleSignInBtn()} className='bg-indigo-200 flex w-[70%] lg:w-[20%] gap-4 items-center cursor-pointer rounded-sm justify-center mx-auto mt-10 py-4 text-xl '>
        <FcGoogle className='text-3xl'/>
        <h1 className='text-center '>Sign in with Google</h1>
    </div>
    <div className=' text-center space-y-2 mt-2  text-2xl'>
      <img className='w-[6%] mx-auto rounded-full' src={user?.photoURL} alt="" />
    <h1>{user?.displayName}</h1>
  
    </div>
    </>
  )
}

export default SignInBtn