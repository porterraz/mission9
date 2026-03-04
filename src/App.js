import React from 'react';
import './App.css';
import data from './CollegeBasketballTeams.json'; // Imports the JSON directly into a variable

// Component 1: Header Section
function Header() {
  return (
    <header style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h1>NCAA College Basketball Teams</h1>
      <p>Your comprehensive guide to all the colleges competing in NCAA Basketball.</p>
    </header>
  );
}

// Component 2: Team Card
function TeamCard({ school, mascot, city, state }) {
  return (
    <div style={{ 
        border: '1px solid #ddd', 
        margin: '10px', 
        padding: '15px', 
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        width: '300px'
      }}>
      <h2>{school}</h2>
      <p><strong>Mascot:</strong> {mascot}</p>
      <p><strong>Location:</strong> {city}, {state}</p>
    </div>
  );
}

// Component 3: Team List
function TeamList() {
  // Note: Depending on the exact structure of Hilton's JSON, the array might be nested. 
  // Make sure the property path here matches your JSON structure.
  const teams = data.teams; 

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {teams.map((team, index) => (
        <TeamCard
          key={index}
          school={team.school}
          mascot={team.name}
          city={team.city}
          state={team.state}
        />
      ))}
    </div>
  );
}

// Main App Component
function App() {
  return (
    <div className="App">
      <Header />
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <TeamList />
      </div>
    </div>
  );
}

export default App;