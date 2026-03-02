import React from 'react';
import './App.css'; // предполагается, что у тебя есть стили

function Greeting({ name }) {
  return <h2>Hello, {name}!</h2>;
}

function ProfileCard({ name, profession, imageUrl, isActive }) {
  return (
    <div className="profile-card">
      <img src={imageUrl} alt={name} className="profile-img" />
      <h3>{name}</h3>
      <p>{profession}</p>
      <span className={`badge ${isActive ? 'active' : 'inactive'}`}>
        {isActive ? 'Active' : 'Inactive'}
      </span>
    </div>
  );
}

function App() {
  // Task 3 variables
  const name = "Абушахман";
  const year = 2026;
  const age = 22; // пример возраста

  // Task 4 list
  const fruits = ["Apple", "Banana", "Orange"];

  return (
    <>
      {/* Общий контейнер для центрирования всего контента */}
      <div className="page-container">

        {/* Введение */}
        <header className="lab-header">
          <h1>Lab Work: Introduction to JSX in React</h1>
          <p>Course: Front-End Development</p>
        </header>

        {/* Task 1 */}
        <section className="task">
          <h2>Task 1: Basic JSX Rendering</h2>
          <div className="container">
            <h1>Welcome to JSX Lab</h1>
            <p>This is a paragraph below the heading.</p>
          </div>
          <p className="note">
            Всё обёрнуто в один родительский элемент (иначе ошибка).
          </p>
        </section>

        {/* Task 2 */}
        <section className="task">
          <h2>Task 2: JSX Rules Practice (fixed version)</h2>
          <div className="container">
            <h1>JSX Example</h1>
            <p>This is correct JSX</p>
          </div>
          <p className="note">
            Правила соблюдены: теги закрыты, className вместо class, один корень.
          </p>
        </section>

        {/* Task 3 */}
        <section className="task">
          <h2>Task 3: Embedding Expressions in JSX</h2>
          <div className="container">
            <h3>Hello, {name}!</h3>
            <p>Current year: {year}</p>
            <p>Result of 5 + 5 = {5 + 5}</p>
            <p>Boolean result of 10 {'>'} 5: {10 > 5 ? 'true' : 'false'}</p>

            {/* Conditional rendering */}
            <p>Status (ternary): {age >= 18 ? 'Adult' : 'Minor'}</p>
            <p>Status (&&): {age >= 18 && 'You are Adult — full access!'}</p>
          </div>
        </section>

        {/* Task 4 */}
        <section className="task">
          <h2>Task 4: Rendering Lists</h2>
          <div className="container">
            <ul>
              {fruits.map((fruit, index) => (
                <li key={index}>{fruit}</li>
              ))}
            </ul>
            <p className="note">
              Key обязателен: React использует его для эффективного обновления списка. Без key — warning в консоли и возможные баги при изменении списка.
            </p>
          </div>
        </section>

        {/* Task 5 */}
        <section className="task">
          <h2>Task 5: Reusable Component with Props</h2>
          <div className="container">
            <Greeting name={name} />
            <p className="note">Компонент Greeting получает имя через props.</p>
          </div>
        </section>

        {/* Task 6 */}
        <section className="task">
          <h2>Task 6: Mini Challenge – Dynamic Profile Card</h2>
          <div className="container center">
            <ProfileCard
              name="Абушахман"
              profession="Front-End Student"
              imageUrl="https://via.placeholder.com/150?text=Abush"
              isActive={true}
            />
          </div>
        </section>

        {/* Bonus button */}
        <div className="center">
          <button
            className="bonus-btn"
            onClick={() => alert("JSX Lab completed! 🎉")}
          >
            Complete Lab (Bonus onClick)
          </button>
        </div>

      </div>
    </>
  );
}

export default App;