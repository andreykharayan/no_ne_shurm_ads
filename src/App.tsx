import { HomePage } from './page/HomePage'
import './App.css'

function App() {
  



  return (
    <main className='w-[400px] min-h-[500px] bg-slate-950 text-slate-100 flex flex-col gap-4 select-none'>


      <header className='flex justify-center items-center'>

        <div className='w-[20%] flex justify-start items-start'>
          <span className="rounded bg-slate-900 px-2 py-0.5 text-xs font-mono text-slate-400 border border-slate-800">
            v0.1.0
          </span>
        </div>

        <div className='w-[80%] flex items-center'>

          <span></span>
          <h2 className='text-sm font-semibold tracking-tight'>AdBlocker. Не штурм</h2>

        </div>
        
        

      </header>


      <section aria-labelledby='mailru-heading' className='rounded-xl border border-slate-800'>

        <div className='flex justify-end items-center p-1'>

          <p className='border border-white/20 rounded-xl text-xs text-slate-400 p-2'>
            Пауза
          </p>

        </div>

        <div className='flex'>
          <HomePage />
        </div>

      </section>


      <footer className='rounded-xl border border-slate-800/60'>

        <span className='text-xs text-slate-400'>Заблокировано элементов: </span>
        <output className='text-base'>count</output>

      </footer>

    </main>
  )
}

export default App
