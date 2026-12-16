import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react'
import { AIEngineeringWindow } from './components/AIEngineeringWindow'
import { AboutWindow } from './components/AboutWindow'
import { ContactNote } from './components/ContactNote'
import { ContextMenu } from './components/ContextMenu'
import { DockBar } from './components/DockBar'
import { HeroIntro } from './components/HeroIntro'
import { JapaneseResumeWindow } from './components/JapaneseResumeWindow'
import { MenuBar } from './components/MenuBar'
import { MobileHome } from './components/MobileHome'
import { ProjectCard } from './components/ProjectCard'
import { ProjectWindow } from './components/ProjectWindow'
import { SpotlightModal } from './components/SpotlightModal'
import { Toast } from './components/Toast'
import { EMAIL, WALLPAPERS, projects } from './data/projects'
import type { Project } from './data/projects'
import { useMediaQuery } from './hooks/useMediaQuery'

type Panel = 'about' | 'resume' | 'ai' | null
type ContextMenuState = { x: number; y: number } | null

function readInitialState(): { project: Project | null; panel: Panel } {
  if (typeof window === 'undefined') return { project: null, panel: null }
  const params = new URLSearchParams(window.location.search)
  const slug = params.get('project')
  if (slug) {
    const found = projects.find((p) => p.slug === slug)
    if (found) return { project: found, panel: null }
  }
  const panelParam = params.get('panel')
  if (panelParam === 'about' || panelParam === 'resume' || panelParam === 'ai') {
    return { project: null, panel: panelParam }
  }
  return { project: null, panel: null }
}

function syncUrl(project: Project | null, panel: Panel) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  url.searchParams.delete('project')
  url.searchParams.delete('panel')
  if (project) {
    url.searchParams.set('project', project.slug)
  } else if (panel) {
    url.searchParams.set('panel', panel)
  }
  window.history.replaceState(null, '', url.pathname + url.search)
}

function App() {
  const initial = readInitialState()
  const [activeProject, setActiveProject] = useState<Project | null>(
    initial.project,
  )
  const [activePanel, setActivePanel] = useState<Panel>(initial.panel)
  const [spotlightOpen, setSpotlightOpen] = useState(false)
  const [contextMenu, setContextMenu] = useState<ContextMenuState>(null)
  const [wallpaperIndex, setWallpaperIndex] = useState(0)
  const [resetVersion, setResetVersion] = useState(0)
  const [hasMovedIcons, setHasMovedIcons] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const isMobileLayout = useMediaQuery('(max-width: 899px)')
  const shortLandscape = useMediaQuery(
    '(max-height: 540px) and (orientation: landscape) and (min-width: 900px)',
  )
  const showIntro = useMediaQuery(
    '(min-width: 900px) and (min-height: 560px)',
  )
  const showContactNote = useMediaQuery(
    '(min-width: 900px) and (min-height: 680px)',
  )

  const wallpaper = WALLPAPERS[wallpaperIndex] ?? WALLPAPERS[0]

  const showToast = useCallback((message: string) => {
    setToastMessage(message)
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null)
      toastTimerRef.current = null
    }, 2400)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    syncUrl(activeProject, activePanel)
  }, [activeProject, activePanel])

  const openProject = useCallback((project: Project) => {
    setContextMenu(null)
    setActivePanel(null)
    setActiveProject(project)
  }, [])

  const openPanel = useCallback((panel: Exclude<Panel, null>) => {
    setContextMenu(null)
    setActiveProject(null)
    setActivePanel(panel)
  }, [])

  const closeAllWindows = useCallback(() => {
    setActiveProject(null)
    setActivePanel(null)
  }, [])

  const stepProject = useCallback(
    (delta: number) => {
      if (!activeProject) return
      const index = projects.findIndex((p) => p.id === activeProject.id)
      if (index === -1) return
      const next = projects[(index + delta + projects.length) % projects.length]
      setActiveProject(next)
    },
    [activeProject],
  )

  const handleToggleWallpaper = useCallback(() => {
    setWallpaperIndex((prev) => {
      const nextIndex = (prev + 1) % WALLPAPERS.length
      showToast(`Wallpaper: ${WALLPAPERS[nextIndex].name}`)
      return nextIndex
    })
  }, [showToast])

  const handleResetLayout = useCallback(() => {
    setResetVersion((prev) => prev + 1)
    setHasMovedIcons(false)
    showToast('Desktop icons reset')
  }, [showToast])

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(EMAIL)
        .then(() => showToast(`Copied ${EMAIL}`))
        .catch(() => {
          window.location.href = `mailto:${EMAIL}`
        })
    } else {
      window.location.href = `mailto:${EMAIL}`
    }
  }, [showToast])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setContextMenu(null)
        setSpotlightOpen((prev) => !prev)
        return
      }

      const target = event.target as HTMLElement | null
      const typing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable

      if (
        typing ||
        spotlightOpen ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return
      }

      if (event.key === '/') {
        event.preventDefault()
        setContextMenu(null)
        setSpotlightOpen(true)
        return
      }

      if (event.key >= '1' && event.key <= '6') {
        const chosen = projects[Number(event.key) - 1]
        if (chosen) {
          event.preventDefault()
          openProject(chosen)
        }
        return
      }

      const lower = event.key.toLowerCase()
      if (lower === 'w' && !activeProject && !activePanel) {
        event.preventDefault()
        handleToggleWallpaper()
      } else if (lower === 'a' && !activeProject && !activePanel) {
        event.preventDefault()
        openPanel('about')
      } else if (lower === 'j' && !activeProject && !activePanel) {
        event.preventDefault()
        openPanel('resume')
      } else if (lower === 'i' && !activeProject && !activePanel) {
        event.preventDefault()
        openPanel('ai')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    activePanel,
    activeProject,
    handleToggleWallpaper,
    openPanel,
    openProject,
    spotlightOpen,
  ])

  const handleDesktopContextMenu = (event: ReactMouseEvent<HTMLElement>) => {
    if (isMobileLayout || activeProject || activePanel || spotlightOpen) return
    const target = event.target as HTMLElement
    if (target.closest('button, a, header, nav')) return
    event.preventDefault()
    setContextMenu({ x: event.clientX, y: event.clientY })
  }

  const activeLabel = activeProject
    ? activeProject.title
    : activePanel === 'about'
      ? 'About Me'
      : activePanel === 'resume'
        ? '履歴書・職務経歴書'
        : activePanel === 'ai'
          ? 'AI Engineering'
          : 'Selected Work'

  const activeProjectIndex = activeProject
    ? projects.findIndex((p) => p.id === activeProject.id)
    : -1

  const rootStyle: CSSProperties = {
    width: '100%',
    height: '100dvh',
    overflow: 'hidden',
    position: 'relative',
    background: '#0b1220',
  }

  const gradientStyle: CSSProperties = {
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    background:
      wallpaper.id === 'fuji'
        ? 'linear-gradient(180deg, rgba(6,12,22,0.28) 0%, rgba(6,12,22,0.12) 45%, rgba(4,8,16,0.68) 100%)'
        : 'linear-gradient(180deg, rgba(4,8,16,0.42) 0%, rgba(4,8,16,0.22) 45%, rgba(4,8,16,0.74) 100%)',
    pointerEvents: 'none',
    transition: 'background 0.45s ease',
  }

  return (
    <main style={rootStyle} onContextMenu={handleDesktopContextMenu}>
      <div className="no-print" aria-hidden="true">
        {WALLPAPERS.map((wp, idx) => (
          <div
            key={wp.id}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 0,
              backgroundImage: `url("${wp.src}")`,
              backgroundSize: 'cover',
              backgroundPosition: wp.id === 'fuji' ? 'center top' : 'center',
              backgroundRepeat: 'no-repeat',
              opacity: idx === wallpaperIndex ? 1 : 0,
              transition: 'opacity 0.6s ease',
            }}
          />
        ))}
        <div style={gradientStyle} />
      </div>

      <div className="no-print">
        {isMobileLayout ? (
          <MobileHome
            wallpaper={wallpaper}
            activePanel={activePanel}
            onOpenProject={openProject}
            onOpenAI={() => openPanel('ai')}
            onOpenAbout={() => openPanel('about')}
            onOpenResume={() => openPanel('resume')}
            onOpenSpotlight={() => setSpotlightOpen(true)}
            onToggleWallpaper={handleToggleWallpaper}
            onCopyEmail={handleCopyEmail}
          />
        ) : (
          <>
            <MenuBar
              activeLabel={activeLabel}
              wallpaper={wallpaper}
              hasMovedIcons={hasMovedIcons}
              onToggleWallpaper={handleToggleWallpaper}
              onResetLayout={handleResetLayout}
              onOpenSpotlight={() => setSpotlightOpen(true)}
              onOpenAI={() => openPanel('ai')}
              onOpenAbout={() => openPanel('about')}
              onOpenResume={() => openPanel('resume')}
              onCopyEmail={handleCopyEmail}
            />

            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={openProject}
                resetVersion={resetVersion}
                onIconMoved={() => setHasMovedIcons(true)}
                short={shortLandscape}
              />
            ))}

            {showIntro && (
              <HeroIntro
                onOpenAbout={() => openPanel('about')}
                onOpenAI={() => openPanel('ai')}
                onOpenSpotlight={() => setSpotlightOpen(true)}
              />
            )}

            {showContactNote && <ContactNote />}

            <DockBar
              activePanel={activePanel === 'ai' ? null : activePanel}
              onOpenAbout={() => openPanel('about')}
              onOpenResume={() => openPanel('resume')}
              onCopyEmail={handleCopyEmail}
            />
          </>
        )}
      </div>

      {activeProject && (
        <ProjectWindow
          key={`project-${activeProject.id}`}
          project={activeProject}
          projectIndex={activeProjectIndex}
          totalProjects={projects.length}
          onClose={closeAllWindows}
          onPrev={() => stepProject(-1)}
          onNext={() => stepProject(1)}
        />
      )}

      {!activeProject && activePanel === 'ai' && (
        <AIEngineeringWindow
          onClose={closeAllWindows}
          onOpenProject={openProject}
          onOpenAbout={() => openPanel('about')}
        />
      )}

      {!activeProject && activePanel === 'about' && (
        <AboutWindow
          onClose={closeAllWindows}
          onOpenResume={() => openPanel('resume')}
        />
      )}

      {!activeProject && activePanel === 'resume' && (
        <JapaneseResumeWindow
          onClose={closeAllWindows}
          onOpenEnglish={() => openPanel('about')}
        />
      )}

      {spotlightOpen && (
        <SpotlightModal
          wallpaper={wallpaper}
          hasMovedIcons={hasMovedIcons}
          onClose={() => setSpotlightOpen(false)}
          onOpenProject={openProject}
          onOpenAI={() => openPanel('ai')}
          onOpenAbout={() => openPanel('about')}
          onOpenResume={() => openPanel('resume')}
          onCopyEmail={handleCopyEmail}
          onToggleWallpaper={handleToggleWallpaper}
          onResetLayout={handleResetLayout}
        />
      )}

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          wallpaper={wallpaper}
          hasMovedIcons={hasMovedIcons}
          onClose={() => setContextMenu(null)}
          onOpenSpotlight={() => setSpotlightOpen(true)}
          onToggleWallpaper={handleToggleWallpaper}
          onResetLayout={handleResetLayout}
          onOpenAI={() => openPanel('ai')}
          onOpenAbout={() => openPanel('about')}
          onOpenResume={() => openPanel('resume')}
          onCopyEmail={handleCopyEmail}
        />
      )}

      <div className="no-print">
        <Toast message={toastMessage} />
      </div>
    </main>
  )
}

export default App
