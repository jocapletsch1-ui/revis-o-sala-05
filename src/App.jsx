
import s from './App.module.css'

function App() {

  return (
    <>
      <nav>
        <a href=""></a>
        <a href=""></a>
        <a href=""></a>
      </nav>
      <main>
          <section id='s1'>
          <h1>Pletsch's Forge</h1>
          </section>
          <section id='s2'>
            <div className={s.left}>
              <img src="" alt="" />
            </div>

            <div className={s.right}>
            <h2>A melhor consultoria de treino e dieta</h2>
            <p>Feita por: Joaquim Tataren</p>
            </div>
          </section>
          <section id='s3'>

            <div className={s.cards}>
              <img src="../../imagens/594ed481a138b25b86a800eec9a3c9da-redimensionado-para-400x300.jpeg" alt="" />
              <div className={s.cardsTexts}>
                <h3>Cliente 1</h3>
                <p>Depois de 6 meses de consultoria teve esse resultado.</p>
              </div>
            </div>

            <div className={s.cards}>
              <img src="../../imagens/images-redimensionado-para-400x300.jpeg" alt="" />
              <div className={s.cardsTexts}>
                <h3>Cliente 2</h3>
                <p>Depois de 9 meses de consultoria teve esse resultado.</p>
              </div>
            </div>

            <div className={s.cards}>
              <img src="../../imagens/Ronnie-Coleman-Profile-redimensionado-para-400x300.jpeg" alt="" />
              <div className={s.cardsTexts}>
                <h3>Cliente 3</h3>
                <p>Depois de 10 meses de consultoria teve esse resultado.</p>
              </div>
            </div>

          </section>
      </main>
      <footer>
        <a href=""></a>
        <a href=""></a>
        <a href=""></a>
      </footer>
    </>
  )
}

export default App
