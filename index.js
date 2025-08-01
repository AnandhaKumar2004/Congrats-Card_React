const element = (
  <div className='bg-container'>
    <h1 className='header'>Congratulations</h1>
    <div className="card-container">
      <img
        src='https://assets.ccbp.in/frontend/react-js/congrats-card-profile-img.png'
        className='profie-img'
      />
      <p>Vishnu Institute of Computer Education and Technology, Bhimavaram</p>
      <img
        src='https://assets.ccbp.in/frontend/react-js/congrats-card-watch-img.png'
        className='watch-img'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
