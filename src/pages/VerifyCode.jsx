import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import TextUtil from "@/components/TextUtil";
import { useTheme } from "next-themes";
import loginCover from "../assets/loginCover.avif"
import { useNavigate } from "react-router-dom";

{/* <InputOTP maxLength={6} defaultValue="123456">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP> */}

export function VerifyCode() {
  const {theme, setTheme} = useTheme();
  const navigate = useNavigate();

  return (
    <main className="lg:min-h-screen pt-18 md:pt-20 flex flex-col lg:flex-row"> 
      
      <section className="relative h-20 lg:h-auto lg:flex-1 lg:w-1/2 overflow-hidden">
        <img
            src={loginCover}
            alt="login-cover-image"
            className="absolute inset-0 w-full h-full object-cover"
        />

        <div className={`absolute inset-0 bg-linear-to-b ${theme == "light" ? "from-primary/40 via-primary/70 to-primary" : "from-background-body/40 via-background-body/70 to-background-body"}`} />
      </section>

      <section className='flex flex-col gap-6 py-10 sm:px-4 lg:px-10 bg-background-body justify-center items-center lg:w-1/2'>

        <div className='flex flex-col gap-2 w-full'>
          <TextUtil wantBeforeContent={true} text={"check your inbox"}/>
          <h2 className='text-left text-primary sm:text-2xl md:text-3xl lg:text-4xl font-semibold md:heading-xl'>Verify your email</h2>

          <div className="flex sm:flex-col md:flex-row md:gap-1">
            <h4>We sent a 6-digit code to 
            </h4>
            <h4 className="text-muted font-semibold font-primary  sm:text-md">d....l@example.com</h4>
          </div>
        </div>

        <form action="" className='bg-background-body flex flex-col gap-10 w-full justify-center items-center'>
          <InputOTP maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} className={"sm:h-12 sm:w-12 md:h-16 md:w-16 sm:text-md md:text-lg border-primary"}/>
              <InputOTPSlot index={1} className={"sm:h-12 sm:w-12 md:h-16 md:w-16 sm:text-md md:text-lg border-primary"}/>
              <InputOTPSlot index={2} className={"sm:h-12 sm:w-12 md:h-16 md:w-16 sm:text-md md:text-lg border-primary"}/>
              <InputOTPSlot index={3} className={"sm:h-12 sm:w-12 md:h-16 md:w-16 sm:text-md md:text-lg border-primary"}/>
              <InputOTPSlot index={4} className={"sm:h-12 sm:w-12 md:h-16 md:w-16 sm:text-md md:text-lg border-primary"}/>
              <InputOTPSlot index={5} className={"sm:h-12 sm:w-12 md:h-16 md:w-16 sm:text-md md:text-lg border-primary"}/>
            </InputOTPGroup>
          </InputOTP>

          <button className='transform hover:-translate-y-1 duration-200 ease-in-out btn-1 gap-2 justify-center items-center sm:text-[16px] w-full'>
          Verify Code
          </button>
        </form>

        <div className="flex gap-2">
          <p className='text-left text-secondary font-secondary sm:text-md'>Didn't get it?</p>
          <button className="text-muted font-semibold font-secondary hover:underline sm:text-md cursor-pointer">Resend code</button>
          <h4 className="text-left text-secondary font-secondary sm:text-md">in 0:60</h4>
        </div>

        <div className="flex gap-2">
          <p className='text-left text-secondary font-secondary sm:text-md'>Wrong email?</p>
          <button onClick={()=>navigate("/forgot-password")} className="text-muted font-semibold font-secondary hover:underline sm:text-md cursor-pointer">Edit it</button>
        </div>

      </section>
    </main>
  )
}
