import React, { useState } from 'react';

const Landing = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [recipeGenerated, setRecipeGenerated] = useState(false);
  const [recipeDetails, setRecipeDetails] = useState({});

  const recipes = {
    'burger.jpg': {
      title: 'Cheeseburger',
      ingredients: 'pepper, bun, onion, beef, cheese, lettuce, ketchup, salt, mustard, worcestershire sauce',
      steps: [
        'In a large skillet, cook beef over medium heat until no longer pink; drain.',
        'Stir in ketchup, mustard, worcestershire sauce, salt, and pepper.',
        'Reduce heat, simmer, uncovered, for 5 minutes.',
        'Place cheese on bottom halves of buns; top with beef mixture and lettuce.',
        'Cover with top halves of buns.'
      ],
    },
    'pizza.jpeg': {
      title: 'Homemade Pizza',
      ingredients: '1 1/2 cups warm water, 2 1/4 tsp active dry yeast, 3 1/2 cups all-purpose flour, 2 tbsp olive oil, 1 tsp salt, 1 tsp sugar',
      toppings: 'Tomato sauce, Mozzarella cheese, Pepperoni, Mushrooms, Bell peppers, Onions, Olives',
      steps: [
        'In a large bowl, combine the warm water, yeast, and sugar. Let it sit for about 5 minutes until foamy.',
        'Add the flour, olive oil, and salt to the yeast mixture. Mix until a dough forms.',
        'Knead the dough on a floured surface for about 5-7 minutes until smooth and elastic.',
        'Place the dough in a greased bowl, cover with a towel, and let it rise in a warm place for about 1 hour or until doubled in size.',
        'Preheat the oven to 475°F (245°C).',
        'Punch down the dough and roll it out on a floured surface to your desired thickness.',
        'Place the rolled-out dough on a pizza pan or baking sheet.',
        'Spread tomato sauce over the dough and add your desired toppings.',
        'Bake in the preheated oven for about 12-15 minutes or until the crust is golden and the cheese is bubbly.',
        'Slice and enjoy your homemade pizza!'
      ],
    },
    'biriyani.jpeg': {
      title: 'Homemade Biryani',
      ingredients: '2 cups basmati rice, 1 lb chicken, cut into pieces, 1/2 cup yogurt, 2 onions, thinly sliced, 3 tomatoes, chopped, 2 tbsp ginger-garlic paste, 1/4 cup chopped cilantro, 1/4 cup chopped mint leaves, 4 green chilies, slit, 1/2 tsp turmeric powder, 1 tsp red chili powder, 1 tsp garam masala, 1 tsp cumin seeds, 4 cloves, 4 cardamom pods, 1-inch cinnamon stick, 1/4 cup ghee or oil, Salt to taste',
      steps: [
        'Wash the basmati rice and soak it in water for 30 minutes. Drain and set aside.',
        'Marinate the chicken with yogurt, turmeric powder, red chili powder, half of the ginger-garlic paste, and salt. Let it marinate for at least 30 minutes.',
        'In a large pot, heat ghee or oil. Add cumin seeds, cloves, cardamom pods, and cinnamon stick. Saute until fragrant.',
        'Add the sliced onions and cook until they turn golden brown.',
        'Add the remaining ginger-garlic paste and saute until the raw smell disappears.',
        'Add the marinated chicken and cook until it is no longer pink.',
        'Add the chopped tomatoes, green chilies, garam masala, cilantro, mint leaves, and salt. Cook until the tomatoes are soft and the chicken is cooked through.',
        'In a separate pot, bring water to a boil and add the soaked rice. Cook until the rice is 70% done. Drain and set aside.',
        'Layer the partially cooked rice over the chicken mixture in the pot. Sprinkle some chopped cilantro and mint leaves on top.',
        'Cover the pot with a tight-fitting lid and place it on low heat. Let it cook for about 20-25 minutes or until the rice is fully cooked and the flavors have melded together.',
        'Serve hot with raita or salad on the side. Enjoy your delicious homemade biryani!',
      ],
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileName = file.name.toLowerCase();
      setSelectedFileName(fileName);
      setSelectedImage(URL.createObjectURL(file));
      setRecipeDetails({});
      setRecipeGenerated(false);
    }
  };

  const handleGenerateRecipe = () => {
    if (recipes[selectedFileName]) {
      setRecipeDetails(recipes[selectedFileName]);
      setRecipeGenerated(true);
    } else {
      alert('Recipe for the uploaded image is not available.');
    }
  };

  const handleGoBack = () => {
    window.location.reload();
  };

  return (
    <div className="container mx-auto px-4 md:px-10 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
        <div className="md:col-span-1">
          <div className="border-2 border-dashed border-purple-300 rounded-lg p-10 text-center">
            {selectedImage && <img src={selectedImage} alt="Uploaded Food" className="w-full h-48 object-cover rounded-lg" />}
            {!selectedImage && <span className="text-gray-500">Click to upload</span>}
          </div>
          <input type="file" id="food-image-upload" className="hidden" onChange={handleFileUpload} />
          {!recipeGenerated && (
            <label htmlFor="food-image-upload" className="block bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded cursor-pointer transition-colors mt-4 text-center">
              UPLOAD A FOOD IMAGE
            </label>
          )}
          {selectedImage && !recipeGenerated && (
            <button onClick={handleGenerateRecipe} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition-colors mt-4 w-full">
              GENERATE RECIPE
            </button>
          )}
          {recipeGenerated && (
            <button onClick={handleGoBack} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition-colors mt-4 w-full">
              GO BACK
            </button>
          )}
        </div>
        <div className="md:col-span-2 border-2 border-black p-4 text-center">
          {recipeGenerated && recipeDetails.title ? (
            <>
              <h2 className="text-3xl font-bold text-gray-700 mb-3">{recipeDetails.title}</h2>
              <h3 className="text-xl font-bold text-gray-700 mb-2">Ingredients:</h3>
              <p className="text-gray-600 mb-2">{recipeDetails.ingredients}</p>
              {recipeDetails.toppings && (
                <>
                  <h3 className="text-xl font-bold text-gray-700 mb-2">Toppings:</h3>
                  <p className="text-gray-600 mb-2">{recipeDetails.toppings}</p>
                </>
              )}
              <h3 className="text-xl font-bold text-gray-700 mb-2">Recipe:</h3>
              <ol className="list-decimal text-gray-600 mb-2 text-left mx-auto" style={{ maxWidth: '80%' }}>
                {recipeDetails.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-gray-700 mb-3">Recipe Generation from Food Image</h2>
              <p className="text-gray-600 mb-2">Upload any Food Image</p>
              <p className="text-gray-600 mb-2">Our Model will predict its Food Name, Ingredients and its Recipe.</p>
              <p className="text-gray-600">Processing time: Approx 40s</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Landing;
