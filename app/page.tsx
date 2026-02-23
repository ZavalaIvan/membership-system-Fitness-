"use client"

import { useState, useCallback } from "react"
import { SplashScreen } from "@/components/splash-screen"
import { HomeScreen } from "@/components/home-screen"
import { GymsList } from "@/components/gyms-list"
import { GymProfile } from "@/components/gym-profile"
import { ClassesList } from "@/components/classes-list"
import { ReservationScreen } from "@/components/reservation-screen"
import { QrScreen } from "@/components/qr-screen"
import { BottomNav } from "@/components/bottom-nav"

type ScreenData = Record<string, string>

export default function Page() {
  const [currentScreen, setCurrentScreen] = useState("splash")
  const [screenData, setScreenData] = useState<ScreenData>({})

  const navigate = useCallback((screen: string, data?: ScreenData) => {
    setCurrentScreen(screen)
    if (data) setScreenData(data)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const showNav = !["splash", "reservation"].includes(currentScreen)

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-lg">
        {currentScreen === "splash" && (
          <SplashScreen onExplore={() => navigate("home")} />
        )}

        {currentScreen === "home" && <HomeScreen onNavigate={navigate} />}

        {currentScreen === "gyms" && <GymsList onNavigate={navigate} />}

        {currentScreen === "gymProfile" && (
          <GymProfile gymId={screenData.gymId || "1"} onNavigate={navigate} />
        )}

        {currentScreen === "classes" && <ClassesList onNavigate={navigate} />}

        {currentScreen === "reservation" && (
          <ReservationScreen
            classId={screenData.classId || "c1"}
            onNavigate={navigate}
          />
        )}

        {currentScreen === "qr" && <QrScreen onNavigate={navigate} />}
      </div>

      {showNav && (
        <BottomNav activeScreen={currentScreen} onNavigate={navigate} />
      )}
    </main>
  )
}
