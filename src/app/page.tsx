import { Shield, Users, Calendar, Trophy, Sword, Crown, Zap, Target, Skull, Flame, Droplets } from 'lucide-react'
import Navigation from '@/components/Navigation'
import JoinUs from '@/components/JoinUs'
import AchievementStats from '@/components/AchievementStats'
import GuildPvPOverview from '@/components/GuildPvPOverview'
import styles from './page.module.scss'
import Link from 'next/link'
import Image from 'next/image'
import achievementData from '@/data/generated/achievements-data.json'
import pvpData from '@/data/generated/pvp-activity.json'


export default function Home() {
  return (
    <div className="bg-[#101010]">
      <Navigation />
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/glads_p1.webp"
            alt="Blood Achievements Background"
            width={1920}
            height={1080}
            priority
            quality={90}
            className="w-full h-full object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Content: text on top, button at bottom */}
        <div className="relative z-10 flex flex-col justify-between min-h-screen w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-56 sm:pt-64 pb-12 sm:pb-16">
          <div className="text-center">
            <div className="gothic-guild-text text-2xl font-medium text-white tracking-wide drop-shadow-lg">
              ukrainian pvp guild
            </div>
            <h1 className="text-6xl font-black text-white sm:text-7xl md:text-8xl mt-4 mb-4 tracking-wider drop-shadow-2xl">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-800">
                CBITAHOK KPOBI
              </span>
            </h1>
            <div className="gothic-subtitle text-xl font-medium text-white tracking-wide drop-shadow-lg">
              in World of Warcraft
            </div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/gallery"
              className="btn btn-lg"
            >
              <Trophy className="h-5 w-5" />
              Season Gladiators
            </Link>
            <a
              href="#join-us"
              className="btn btn-lg btn-primary"
            >
              Join Us
            </a>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/90 to-transparent"></div>
      </div>

      {/* Achievement Stats Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Achievements
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              Guild members who have earned prestigious PvP achievements and titles.
            </p>
          </div>
          
          {/* Achievement Stats Display */}
          <AchievementStats data={achievementData} />
      
          {/* View All Achievements Button */}
          <div className="text-center mt-8">
            <Link 
              href="/achievements" 
              className="btn"
            >
              <Trophy className="h-5 w-5" />
              View All Achievements
            </Link>
          </div>
        </div>
      </div>

      {/* PvP Activity Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              PvP Activity
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              Current season PvP statistics and guild member activity.
            </p>
          </div>
          
          {/* PvP Overview Display */}
          <GuildPvPOverview data={pvpData} />
      
          {/* View PvP Activity Button */}
          <div className="text-center mt-8">
            <Link 
              href="/activity" 
              className="btn"
            >
              <Sword className="h-5 w-5" />
              View PvP Activity
            </Link>
          </div>
        </div>
      </div>

      {/* Join Us Section */}
      <div id="join-us">
        <JoinUs />
      </div>
    </div>
  )
}
