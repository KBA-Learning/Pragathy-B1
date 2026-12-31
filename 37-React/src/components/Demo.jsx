function Demo() {
  const name = 'Ram'
  const x = 100
  const y = 500

  return (
    <>
    <h1>Demo</h1>
    <p>Hello {name}</p>
    <p>{x} and {y} adds to {x+y} </p>
    <p> your name has {name.length} letters</p>
    </>
  )
}

export default Demo