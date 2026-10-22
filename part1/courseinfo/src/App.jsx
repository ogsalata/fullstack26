// Wyświetla nazwę kursu
const Header = (props) => {
  return <h1>{props.course}</h1>
}

// Wyświetla jedną część kursu (nazwa + liczba ćwiczeń)
const Part = (props) => {
  return (
    <p>
      {props.part.name} {props.part.exercises}
    </p>
  )
}

// Wyświetla trzy części kursu
const Content = (props) => {
  return (
    <div>
      <Part part={props.parts[0]} />
      <Part part={props.parts[1]} />
      <Part part={props.parts[2]} />
    </div>
  )
}

// Wyświetla sumę ćwiczeń
const Total = (props) => {
  const sum =
    props.parts[0].exercises +
    props.parts[1].exercises +
    props.parts[2].exercises

  return <p>Number of exercises {sum}</p>
}

const App = () => {
  // wszystkie dane są w jednym obiekcie (zadanie 1.5)
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  )
}

export default App
