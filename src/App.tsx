import { HomePage } from './page/HomePage'
import './App.css'

function App() {
  



  return (
    <main className='w-[900px] bg-slate-950 text-slate-100 flex flex-col gap-4 select-none'>


      <header className='flex justify-center items-center border border-red-500'>

        <div className='flex items-center'>

          <span></span>
          <h1 className='text-sm font-semibold tracking-tight'>CleanWeb RU</h1>

        </div>
        
        <span className="rounded bg-slate-900 px-2 py-0.5 text-xs font-mono text-slate-400 border border-slate-800">
          v0.1.0
        </span>

      </header>


      <section aria-labelledby='mailru-heading' className='rounded-xl border border-slate-800'>

        <div className='flex flex-col'>

          <h2 id='mailru-heading' className='text-sm'>
            Mail.ru
          </h2>

          <p className='text-xs text-slate-400'>
            Ad filter active/pause
          </p>

        </div>

        <div className='flex'>
          <HomePage />
        </div>

      </section>


      <footer className='rounded-xl border border-slate-800/60'>

        <span className='text-xs text-slate-400'>Blocked elements</span>
        <output className='text-base'>count</output>

      </footer>

    </main>
  )
}

export default App
