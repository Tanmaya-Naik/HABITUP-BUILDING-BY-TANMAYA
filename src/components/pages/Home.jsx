import { useSearchParams } from 'react-router-dom'
import { TopBar } from '../apptopbar'
import { Heading } from '../heading'
import { ImageLogo } from '../image'
import { Thought } from '../thoughts/contextbox'
import { useState } from 'react'
import UserDashboard from '../users/userdashboard'
import { WelcomeHero } from './WelcomeHero'

export const Home = ({ logged, setlogged, userinfo }) => {
  const [showdashboard, setShowdashboard] = useState(false);

  return (
    <div className='relative'>
      <div className={`transition-all duration-300 bg-[url("/assets/image.png")] h-167`}>
        <TopBar logged={logged} setlogged={setlogged} onProfileClick={() => setShowdashboard(true)} />
        <div className="flex">
          <div className="pt-20">
            {logged ? (
              <WelcomeHero userName={userinfo.name} />
            ) : (
              <Heading logged={logged} userInfo={userinfo} />
            )}
          </div>

          {/* Render Buddha statue only if NOT logged in */}
          {!logged && (
            <div>
              <ImageLogo />
            </div>
          )}
        </div>


        {/* Show Thoughts section ONLY if NOT logged in */}
        {!logged && (
          <div className='flex bg-black mt-14'>
            <Thought
              thought={"Each good habit is a step closer to your higher self — plant them with faith, grow them with effort, and watch your spirit evolve."}
              signature={"./src/assets/profilephoto.jpg"}
              photo={"./src/assets/profilephoto.jpg"}
            />
            <Thought
              thought={"Each good habit is a step closer to your higher self — plant them with faith, grow them with effort, and watch your spirit evolve."}
              signature={"./src/assets/profilephoto.jpg"}
              photo={"./src/assets/profilephoto.jpg"}
            />
            <Thought
              thought={"Each good habit is a step closer to your higher self — plant them with faith, grow them with effort, and watch your spirit evolve."}
              signature={"./src/assets/profilephoto.jpg"}
              photo={"./src/assets/profilephoto.jpg"}
            />
            <Thought
              thought={"Each good habit is a step closer to your higher self — plant them with faith, grow them with effort, and watch your spirit evolve."}
              signature={"./src/assets/profilephoto.jpg"}
              photo={"./src/assets/profilephoto.jpg"}
            />
          </div>
        )}

      </div>

      {showdashboard && (
        <UserDashboard userInfo={userinfo} onClose={() => setShowdashboard(false)} />
      )}
    </div>
  )
}
