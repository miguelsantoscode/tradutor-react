
import { useState, useEffect } from 'react'
import './App.css'

const languages = [

  { code: 'en', name: 'Inglês' },
  { code: 'es', name: 'espanhol' },
  { code: 'fr', name: 'Francês' },
  { code: 'de', name: 'Alemão' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
]



/*  
LOGICA DE PROGAMAÇÂO 

[x] Selecionar idiomas inicias corretamente
[x] Saber quando o usuario digitou algo no textarea
[x] Reunir as informaçoes para enviar para o servidor
   [x] Idioma atual 
   [x] Idioma a ser traduzido
   [x]  texto traduzir
[] Ativar o loading
[] Mandar os dados para o sevidor
[] Desativvar o loading
   [] ERRO - Mostrar o erro na tela
   [] Mostra o texto traduzido na tela 
[] Função de inverter idiomas     

*/
function App() {

  const [soucerLang, setSourceLang] = useState('pt')
  const [targetLang, setTargetLang] = useState('en')
  const [sourceText, setSourceText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [transletedText, setTransletedText] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {

   if(sourceText){
    const delay = setTimeout(() =>{

      handleTranslate()
    },500)
    return () => clearTimeout(delay)
   }

    //Lingua de origem - soucerlang
    //Lingua que sera traduzido - targetLang
    //do texto para traduzir - soucerText
    handleTranslate()
  }, [sourceText ,  targetLang,  soucerLang ])

  const handleTranslate = async () => {
    setIsLoading(true)

    try{ 


    const response = await fetch(`https://api.mymemory.translated.net/get?q=${sourceText}&langpair=${soucerLang}|${targetLang}`)

    if (!response.ok) {
      throw new Error(`HTTP ERROR: ${response.status}`)
    }
    const data = await response.json()

    setTransletedText(data.responseData.translatedText)
        }catch(err){
          setError(`Erro ao tentar traduzir : ${err.message}. tente novamente`)
        } finally{
          setIsLoading(false)
        }

    setIsLoading(false)
  }

  const swapTranslate = () =>{
    setSourceLang(targetLang)
    setTargetLang(soucerLang)
    setSourceText(transletedText)
  }

  return (

    <div className='min-h-screen bg-gray-300 shadow-sm flex flex-col'  >

      <header className='bg-white shadow-sm'>
        <div className='max-w-5xl  mx-auto px-4 py-3 flex items-center'>
          <h1 className='text-black  text-2xl font-normal'>Tradutor Farions</h1>

        </div>
      </header>
      <main className=" grow flex items-start justify-center px-4 py-8">

        <div className='w-full max-w-5xl bg-white rounded-lg shadow-md overflow-hidden'>

          <div className='flex items-center justify-between p-4 border-b border-gray-200'>

            <select value={soucerLang} onChange={event => setSourceLang(event.target.value)} className='text-sm text-gray-900 bg-transparent border-none  focus:outline-none cursor-pointer'>
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code} className='bg-gray-500  text-white' >
                  {lang.name}
                </option>
              ))}
            </select>

            <button className='p-2 rounded-full hover:bg-gray-100 outline-none' onClick={swapTranslate}>
              <svg className='w-5 h-5  text-gray-600'
                fill='none'
                stroke='currentColor'
                viewBox='00 24 24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='m8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4'

                >


                </path>

              </svg>
            </button>


            <select value={targetLang} onChange={event => setTargetLang(event.target.value)} className='text-sm text-gray-900 bg-transparent border-none  focus:outline-none cursor-pointer'>
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code} className='bg-gray-500 text-white ' >
                  {lang.name}
                </option>
              ))}
            </select>
          </div>


          <div className='grid grid-col md:grid-cols-2'>
            <div className='p-4' >
              <textarea
                value={sourceText}
                onChange={event => setSourceText(event.target.value)}
                placeholder='Digite seu texto...' className='w-full h-40 text-lg text- text-gray-700 bg-transparent resize-none border-none outline-none'>

              </textarea>
            </div>

           <div className='p-4 relative bg-gray-200 border-l border-gray-300'>
  {isLoading ? (
    /* A div de centralização deve ficar toda dentro do bloco true */
    <div className='absolute inset-0 flex items-center justify-center'>
      <div className='animate-spin rounded-full h-8 w-8 border-t-2 border-blue-500'></div>
    </div>
  ) : (
    /* O texto aparece apenas quando não está carregando */
    <p className='text-lg text-textColor'>{transletedText}</p>
  )}
</div>
          </div>



               {error && (
              <div className='p-4 bg-red-100 border-t border-red-400 text-red-700'>
                {error}
              </div>)}




        </div>
      </main>

      <footer className='bg-white border-t border-gray-200 mt-auto text-center'>
        <div className='max-w-5xl mx-auto px-4 py-3 text-sm text-gray-800'>
          &copy; {new Date().getFullYear()} Tradutor farions
        </div>
      </footer>
    </div>
  )
}

export default App
