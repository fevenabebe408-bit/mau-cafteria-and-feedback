import React, { useState } from 'react';

function StudentMenu({ menu }) {
  const [selectedMeal, setSelectedMeal] = useState('breakfast');
  const [showNutrition, setShowNutrition] = useState(false);
  
  // Default menu structure if some data is missing
  const defaultMenu = {
    breakfast: { time: '7:00 AM - 9:00 AM', items: [], description: 'Start your day with energy!' },
    lunch: { time: '12:00 PM - 2:00 PM', items: [], description: 'Power through the afternoon!' },
    dinner: { time: '6:00 PM - 8:00 PM', items: [], description: 'End your day deliciously!' }
  };
  
  const currentMenu = { ...defaultMenu, ...menu };
  
  // Sample nutritional info (you can replace with actual data)
  const getNutritionInfo = (item) => {
    const nutrition = {
      'Pasta': { calories: 450, protein: '15g', carbs: '60g' },
      'Salad': { calories: 150, protein: '5g', carbs: '20g' },
      'Chicken': { calories: 350, protein: '30g', carbs: '10g' },
      'Rice': { calories: 200, protein: '4g', carbs: '45g' },
      'Bread': { calories: 120, protein: '4g', carbs: '22g' },
      'Juice': { calories: 110, protein: '1g', carbs: '26g' },
    };
    return nutrition[item] || { calories: 'N/A', protein: 'N/A', carbs: 'N/A' };
  };

  const meals = [
    { id: 'breakfast', name: ' Breakfast', icon: '', color: '#FF9800', bgColor: '#FFF3E0' },
    { id: 'lunch', name: ' Lunch', icon: '', color: '#4CAF50', bgColor: '#E8F5E9' },
    { id: 'dinner', name: 'Dinner', icon: '', color: '#2196F3', bgColor: '#E3F2FD' }
  ];

  const currentMealData = currentMenu[selectedMeal];
  const currentMealStyle = meals.find(m => m.id === selectedMeal);

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif",
      backgroundColor: '#f9f9f9',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '30px',
        padding: '20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '15px',
        color: 'white',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, fontSize: '2.5em' }}>
          Today's Menu
        </h1>
        <p style={{ margin: '10px 0 0 0', opacity: 0.9 }}>
          Delicious and nutritious meals prepared fresh daily
        </p>
      </div>

      {/* Meal Selection Tabs */}
      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '25px',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        {meals.map(meal => (
          <button
            key={meal.id}
            onClick={() => setSelectedMeal(meal.id)}
            style={{
              flex: '1',
              minWidth: '120px',
              padding: '15px 20px',
              fontSize: '16px',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backgroundColor: selectedMeal === meal.id ? meal.color : '#ffffff',
              color: selectedMeal === meal.id ? 'white' : '#666',
              boxShadow: selectedMeal === meal.id ? '0 4px 15px rgba(0,0,0,0.2)' : '0 2px 5px rgba(0,0,0,0.1)',
              transform: selectedMeal === meal.id ? 'scale(1.05)' : 'scale(1)'
            }}
          >
            <span style={{ fontSize: '24px', marginRight: '8px' }}>{meal.icon}</span>
            {meal.name}
          </button>
        ))}
      </div>

      {/* Current Meal Display */}
      <div style={{
        backgroundColor: currentMealStyle?.bgColor || '#f5f5f5',
        borderRadius: '15px',
        padding: '25px',
        marginBottom: '25px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        animation: 'fadeIn 0.5s ease'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: '20px'
        }}>
          <div>
            <h2 style={{ margin: 0, color: currentMealStyle?.color, fontSize: '28px' }}>
              {meals.find(m => m.id === selectedMeal)?.icon} {meals.find(m => m.id === selectedMeal)?.name}
            </h2>
            <p style={{ margin: '10px 0 0 0', color: '#666', fontSize: '14px' }}>
               {currentMealData?.time || 'Time not specified'}
            </p>
          </div>
          <div style={{
            padding: '8px 15px',
            backgroundColor: currentMealStyle?.color,
            color: 'white',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            {currentMealData?.items?.length || 0} items
          </div>
        </div>

        {currentMealData?.description && (
          <p style={{
            color: '#666',
            marginBottom: '20px',
            fontStyle: 'italic'
          }}>
            {currentMealData.description}
          </p>
        )}

        {/* Menu Items Grid */}
        {currentMealData?.items && currentMealData.items.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '15px',
            marginTop: '20px'
          }}>
            {currentMealData.items.map((item, index) => {
              const nutrition = getNutritionInfo(item);
              return (
                <div
                  key={index}
                  style={{
                    backgroundColor: 'white',
                    padding: '15px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                    border: `2px solid ${currentMealStyle?.color}20`,
                    ':hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
                    }
                  }}
                  onClick={() => setShowNutrition(!showNutrition)}
                >
                  <div style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: currentMealStyle?.color,
                    marginBottom: '10px'
                  }}>
                    {item}
                  </div>
                  
                  {showNutrition && (
                    <div style={{
                      marginTop: '10px',
                      padding: '10px',
                      backgroundColor: '#f9f9f9',
                      borderRadius: '8px',
                      fontSize: '12px',
                      borderTop: `2px solid ${currentMealStyle?.color}`
                    }}>
                      <strong> Nutrition Info:</strong>
                      <div> Calories: {nutrition.calories}</div>
                      <div>Protein: {nutrition.protein}</div>
                      <div> Carbs: {nutrition.carbs}</div>
                    </div>
                  )}
                  
                  <div style={{
                    marginTop: '10px',
                    fontSize: '12px',
                    color: '#999',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <span></span>
                    <span>Click for nutrition info</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            backgroundColor: 'white',
            borderRadius: '10px',
            color: '#999'
          }}>
            No items available for this meal
          </div>
        )}
      </div>

      {/* Additional Info Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginTop: '20px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '10px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '30px', marginBottom: '10px' }}>🌱</div>
          <h4 style={{ margin: '0 0 5px 0', color: '#4CAF50' }}>Fresh Ingredients</h4>
          <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Locally sourced, daily fresh</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '10px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '30px', marginBottom: '10px' }}></div>
          <h4 style={{ margin: '0 0 5px 0', color: '#FF9800' }}>Balanced Diet</h4>
          <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Nutritionally balanced meals</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '10px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '30px', marginBottom: '10px' }}></div>
          <h4 style={{ margin: '0 0 5px 0', color: '#2196F3' }}>Chef Prepared</h4>
          <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Prepared by expert chefs</p>
        </div>
      </div>

      {/* All Meals Summary */}
      <div style={{
        marginTop: '30px',
        backgroundColor: 'white',
        borderRadius: '15px',
        padding: '20px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ margin: '0 0 15px 0', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
           Quick Menu Overview
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {meals.map(meal => (
            <div key={meal.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              padding: '10px',
              backgroundColor: meal.bgColor,
              borderRadius: '10px'
            }}>
              <span style={{ fontSize: '24px' }}>{meal.icon}</span>
              <div style={{ flex: 1 }}>
                <strong style={{ color: meal.color }}>{meal.name}</strong>
                <div style={{ fontSize: '12px', color: '#666' }}>
                  {currentMenu[meal.id]?.time || 'Time TBD'}
                </div>
              </div>
              <div style={{
                backgroundColor: meal.color,
                color: 'white',
                padding: '5px 10px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                {currentMenu[meal.id]?.items?.length || 0} items
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          div {
            animation: fadeIn 0.5s ease;
          }
        `}
      </style>
    </div>
  );
}

export default StudentMenu;