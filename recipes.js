// GrubMaster - Default Recipes Database

const DEFAULT_RECIPES = [
    {
        id: 'r1',
        name: 'Scrambled Eggs & Bacon',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Eggs', quantity: 20, unit: 'eggs', cost: 6.00 },
            { name: 'Bacon', quantity: 2, unit: 'lbs', cost: 12.00 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Toast bread', quantity: 20, unit: 'slices', cost: 3.00 }
        ],
        instructions: '1. Cook bacon in large skillet until crispy\n2. Remove bacon and cook scrambled eggs in bacon fat\n3. Toast bread\n4. Serve hot with butter',
        prepTime: '20 mins'
    },
    {
        id: 'r2',
        name: 'Pancakes with Syrup',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Pancake mix', quantity: 3, unit: 'cups', cost: 4.00 },
            { name: 'Eggs', quantity: 6, unit: 'eggs', cost: 2.00 },
            { name: 'Milk', quantity: 2, unit: 'cups', cost: 1.50 },
            { name: 'Syrup', quantity: 2, unit: 'cups', cost: 6.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 }
        ],
        instructions: '1. Mix pancake mix, eggs, and milk\n2. Heat griddle with butter\n3. Pour 1/4 cup batter per pancake\n4. Flip when bubbles form\n5. Serve with butter and syrup',
        prepTime: '30 mins'
    },
    {
        id: 'r3',
        name: 'Walking Tacos',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Taco seasoning', quantity: 3, unit: 'packets', cost: 3.00 },
            { name: 'Doritos bags', quantity: 10, unit: 'bags', cost: 12.00 },
            { name: 'Shredded cheese', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Lettuce', quantity: 1, unit: 'head', cost: 2.00 },
            { name: 'Tomatoes', quantity: 4, unit: 'tomatoes', cost: 3.00 },
            { name: 'Sour cream', quantity: 1, unit: 'container', cost: 3.00 }
        ],
        instructions: '1. Brown ground beef and drain fat\n2. Add taco seasoning with water per packet\n3. Chop lettuce and tomatoes\n4. Open Doritos bags\n5. Let scouts add beef and toppings to their bag',
        prepTime: '25 mins'
    },
    {
        id: 'r4',
        name: 'Hot Dogs & Chips',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Hot dogs', quantity: 20, unit: 'hot dogs', cost: 8.00 },
            { name: 'Hot dog buns', quantity: 20, unit: 'buns', cost: 6.00 },
            { name: 'Chips', quantity: 2, unit: 'bags', cost: 8.00 },
            { name: 'Ketchup', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Mustard', quantity: 1, unit: 'bottle', cost: 3.00 }
        ],
        instructions: '1. Boil water in large pot\n2. Add hot dogs and cook 5-7 minutes\n3. Warm buns if desired\n4. Serve with condiments and chips',
        prepTime: '15 mins'
    },
    {
        id: 'r5',
        name: 'Spaghetti with Meat Sauce',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Spaghetti pasta', quantity: 2, unit: 'lbs', cost: 4.00 },
            { name: 'Ground beef', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Pasta sauce', quantity: 3, unit: 'jars', cost: 9.00 },
            { name: 'Garlic bread', quantity: 2, unit: 'loaves', cost: 6.00 },
            { name: 'Parmesan cheese', quantity: 1, unit: 'container', cost: 4.00 }
        ],
        instructions: '1. Boil large pot of salted water\n2. Brown ground beef and drain\n3. Add pasta sauce to beef and simmer\n4. Cook spaghetti until al dente\n5. Warm garlic bread\n6. Serve pasta with sauce and cheese',
        prepTime: '35 mins'
    },
    {
        id: 'r6',
        name: 'Campfire Chili',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Kidney beans', quantity: 4, unit: 'cans', cost: 4.00 },
            { name: 'Diced tomatoes', quantity: 4, unit: 'cans', cost: 4.00 },
            { name: 'Chili seasoning', quantity: 3, unit: 'packets', cost: 3.00 },
            { name: 'Onion', quantity: 2, unit: 'onions', cost: 2.00 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Tortilla chips', quantity: 2, unit: 'bags', cost: 6.00 }
        ],
        instructions: '1. Brown ground beef with diced onions\n2. Add beans, tomatoes, and seasoning\n3. Simmer for 20-30 minutes\n4. Serve in bowls with cheese and chips',
        prepTime: '45 mins'
    },
    {
        id: 'r7',
        name: 'Foil Packet Chicken & Vegetables',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken breasts', quantity: 10, unit: 'breasts', cost: 20.00 },
            { name: 'Potatoes', quantity: 5, unit: 'lbs', cost: 5.00 },
            { name: 'Carrots', quantity: 2, unit: 'lbs', cost: 3.00 },
            { name: 'Onions', quantity: 3, unit: 'onions', cost: 3.00 },
            { name: 'Italian dressing', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Aluminum foil', quantity: 1, unit: 'roll', cost: 5.00 }
        ],
        instructions: '1. Cut vegetables into chunks\n2. Place chicken and veggies on foil\n3. Drizzle with Italian dressing\n4. Seal foil packets\n5. Cook on campfire coals for 25-30 mins\n6. Check chicken is fully cooked',
        prepTime: '40 mins'
    },
    {
        id: 'r8',
        name: "S'mores",
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Graham crackers', quantity: 2, unit: 'boxes', cost: 6.00 },
            { name: 'Marshmallows', quantity: 2, unit: 'bags', cost: 6.00 },
            { name: 'Chocolate bars', quantity: 10, unit: 'bars', cost: 15.00 }
        ],
        instructions: '1. Roast marshmallows over campfire\n2. Place between graham crackers with chocolate\n3. Enjoy!',
        prepTime: '10 mins'
    },
    {
        id: 'r9',
        name: 'Oatmeal & Fruit',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Rolled oats', quantity: 5, unit: 'cups', cost: 4.00 },
            { name: 'Milk', quantity: 4, unit: 'cups', cost: 3.00 },
            { name: 'Mixed dried fruit', quantity: 2, unit: 'cups', cost: 5.00 },
            { name: 'Brown sugar', quantity: 0.5, unit: 'cups', cost: 1.00 }
        ],
        instructions: '1. Cook oats with milk until soft\n2. Stir in fruit and sugar\n3. Serve warm',
        prepTime: '10 mins'
    },
    {
        id: 'r10',
        name: 'Breakfast Burritos',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Tortillas', quantity: 10, unit: 'large', cost: 4.00 },
            { name: 'Eggs', quantity: 15, unit: 'eggs', cost: 5.00 },
            { name: 'Cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Salsa', quantity: 2, unit: 'cups', cost: 3.00 }
        ],
        instructions: '1. Scramble eggs\n2. Fill tortillas with eggs, cheese, and salsa\n3. Roll and serve',
        prepTime: '20 mins'
    },
    {
        id: 'r11',
        name: 'French Toast',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Bread slices', quantity: 20, unit: 'slices', cost: 3.00 },
            { name: 'Eggs', quantity: 6, unit: 'eggs', cost: 2.00 },
            { name: 'Milk', quantity: 1, unit: 'cup', cost: 0.75 },
            { name: 'Syrup', quantity: 2, unit: 'cups', cost: 6.00 }
        ],
        instructions: '1. Whisk eggs and milk\n2. Dip bread and fry until golden\n3. Serve with syrup',
        prepTime: '25 mins'
    },
    {
        id: 'r12',
        name: 'Bagels & Cream Cheese',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Bagels', quantity: 10, unit: 'bagels', cost: 8.00 },
            { name: 'Cream cheese', quantity: 2, unit: 'tubs', cost: 6.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 }
        ],
        instructions: '1. Toast bagels if desired\n2. Spread cream cheese or butter\n3. Serve',
        prepTime: '10 mins'
    },
    {
        id: 'r13',
        name: 'Granola & Yogurt',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Granola', quantity: 4, unit: 'cups', cost: 6.00 },
            { name: 'Yogurt', quantity: 10, unit: 'cups', cost: 8.00 },
            { name: 'Honey', quantity: 0.5, unit: 'cups', cost: 2.00 }
        ],
        instructions: '1. Spoon yogurt into bowls\n2. Top with granola and honey\n3. Serve chilled',
        prepTime: '5 mins'
    },
    {
        id: 'r14',
        name: 'BLT Sandwiches',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Bread slices', quantity: 20, unit: 'slices', cost: 3.00 },
            { name: 'Bacon', quantity: 2, unit: 'lbs', cost: 12.00 },
            { name: 'Lettuce', quantity: 2, unit: 'heads', cost: 4.00 },
            { name: 'Tomatoes', quantity: 4, unit: 'tomatoes', cost: 3.00 },
            { name: 'Mayonnaise', quantity: 1, unit: 'jar', cost: 3.00 }
        ],
        instructions: '1. Cook bacon until crispy\n2. Assemble sandwiches with lettuce and tomato\n3. Serve',
        prepTime: '20 mins'
    },
    {
        id: 'r15',
        name: 'Grilled Cheese',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Bread slices', quantity: 20, unit: 'slices', cost: 3.00 },
            { name: 'Cheddar cheese', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 }
        ],
        instructions: '1. Butter bread and add cheese\n2. Grill until golden and cheese melts\n3. Serve hot',
        prepTime: '15 mins'
    },
    {
        id: 'r16',
        name: 'Turkey Wraps',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Tortillas', quantity: 10, unit: 'large', cost: 4.00 },
            { name: 'Sliced turkey', quantity: 2, unit: 'lbs', cost: 12.00 },
            { name: 'Lettuce', quantity: 1, unit: 'head', cost: 2.00 },
            { name: 'Cheese', quantity: 1, unit: 'lb', cost: 4.00 }
        ],
        instructions: '1. Lay out tortillas and add turkey, lettuce, and cheese\n2. Roll tightly and slice in half\n3. Serve',
        prepTime: '10 mins'
    },
    {
        id: 'r17',
        name: 'Chicken Caesar Salad',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Romaine lettuce', quantity: 3, unit: 'heads', cost: 6.00 },
            { name: 'Cooked chicken', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Caesar dressing', quantity: 1, unit: 'bottle', cost: 4.00 },
            { name: 'Croutons', quantity: 1, unit: 'bag', cost: 3.00 },
            { name: 'Parmesan', quantity: 1, unit: 'container', cost: 4.00 }
        ],
        instructions: '1. Chop lettuce and toss with dressing\n2. Add chicken, croutons, and parmesan\n3. Serve chilled',
        prepTime: '15 mins'
    },
    {
        id: 'r18',
        name: 'Quesadillas',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Tortillas', quantity: 10, unit: 'large', cost: 4.00 },
            { name: 'Cheese', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Chicken (optional)', quantity: 2, unit: 'lbs', cost: 10.00 }
        ],
        instructions: '1. Fill tortillas with cheese and chicken\n2. Cook on griddle until golden\n3. Slice and serve with salsa',
        prepTime: '20 mins'
    },
    {
        id: 'r19',
        name: 'Sloppy Joes',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Sloppy Joe sauce', quantity: 2, unit: 'jars', cost: 6.00 },
            { name: 'Buns', quantity: 10, unit: 'buns', cost: 4.00 }
        ],
        instructions: '1. Brown beef and add sauce\n2. Simmer 10 minutes\n3. Serve on buns',
        prepTime: '25 mins'
    },
    {
        id: 'r20',
        name: 'Mac & Cheese',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Macaroni', quantity: 3, unit: 'lbs', cost: 6.00 },
            { name: 'Cheese sauce', quantity: 3, unit: 'cups', cost: 8.00 },
            { name: 'Breadcrumbs', quantity: 1, unit: 'cup', cost: 2.00 }
        ],
        instructions: '1. Cook macaroni\n2. Mix with cheese sauce\n3. Top with breadcrumbs and bake if desired',
        prepTime: '30 mins'
    },
    {
        id: 'r21',
        name: 'BBQ Chicken',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken pieces', quantity: 10, unit: 'pieces', cost: 18.00 },
            { name: 'BBQ sauce', quantity: 2, unit: 'bottles', cost: 6.00 },
            { name: 'Corn on the cob', quantity: 10, unit: 'ears', cost: 8.00 }
        ],
        instructions: '1. Grill chicken and baste with BBQ sauce\n2. Cook corn and serve',
        prepTime: '40 mins'
    },
    {
        id: 'r22',
        name: 'Beef Stew',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Stew beef', quantity: 4, unit: 'lbs', cost: 20.00 },
            { name: 'Potatoes', quantity: 5, unit: 'lbs', cost: 5.00 },
            { name: 'Carrots', quantity: 3, unit: 'lbs', cost: 4.00 },
            { name: 'Beef broth', quantity: 6, unit: 'cups', cost: 4.00 }
        ],
        instructions: '1. Brown beef\n2. Add vegetables and broth\n3. Simmer until tender',
        prepTime: '2 hrs'
    },
    {
        id: 'r23',
        name: 'Veggie Stir Fry',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Mixed vegetables', quantity: 6, unit: 'lbs', cost: 12.00 },
            { name: 'Soy sauce', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Rice', quantity: 5, unit: 'lbs', cost: 6.00 }
        ],
        instructions: '1. Stir fry vegetables with soy sauce\n2. Serve over rice',
        prepTime: '30 mins'
    },
    {
        id: 'r24',
        name: 'Rice & Beans',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Rice', quantity: 5, unit: 'lbs', cost: 6.00 },
            { name: 'Black beans', quantity: 6, unit: 'cans', cost: 6.00 },
            { name: 'Onion', quantity: 2, unit: 'onions', cost: 2.00 }
        ],
        instructions: '1. Cook rice\n2. Heat beans with seasoning\n3. Serve together',
        prepTime: '25 mins'
    },
    {
        id: 'r25',
        name: 'Potato Hash',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Potatoes', quantity: 8, unit: 'lbs', cost: 8.00 },
            { name: 'Onions', quantity: 3, unit: 'onions', cost: 3.00 },
            { name: 'Bell peppers', quantity: 3, unit: 'peppers', cost: 4.00 },
            { name: 'Eggs', quantity: 10, unit: 'eggs', cost: 3.00 }
        ],
        instructions: '1. Dice and fry potatoes with onions and peppers\n2. Top with fried or poached eggs',
        prepTime: '35 mins'
    },
    {
        id: 'r26',
        name: 'Chicken Fajitas',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken strips', quantity: 4, unit: 'lbs', cost: 18.00 },
            { name: 'Bell peppers', quantity: 4, unit: 'peppers', cost: 5.00 },
            { name: 'Onions', quantity: 3, unit: 'onions', cost: 3.00 },
            { name: 'Tortillas', quantity: 20, unit: 'large', cost: 8.00 }
        ],
        instructions: '1. Sauté chicken with peppers and onions\n2. Serve with tortillas and toppings',
        prepTime: '30 mins'
    },
    {
        id: 'r27',
        name: 'Fish Tacos',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'White fish', quantity: 3, unit: 'lbs', cost: 18.00 },
            { name: 'Tortillas', quantity: 20, unit: 'small', cost: 6.00 },
            { name: 'Cabbage', quantity: 1, unit: 'head', cost: 2.00 },
            { name: 'Lime', quantity: 4, unit: 'limes', cost: 2.00 }
        ],
        instructions: '1. Cook fish with light seasoning\n2. Serve in tortillas with cabbage and lime',
        prepTime: '25 mins'
    },
    {
        id: 'r28',
        name: 'Pulled Pork Sandwiches',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Pulled pork', quantity: 6, unit: 'lbs', cost: 30.00 },
            { name: 'Buns', quantity: 10, unit: 'buns', cost: 4.00 },
            { name: 'Coleslaw', quantity: 2, unit: 'lbs', cost: 6.00 }
        ],
        instructions: '1. Heat pulled pork with BBQ sauce\n2. Serve on buns with coleslaw',
        prepTime: '3 hrs (if slow-cooked)'
    },
    {
        id: 'r29',
        name: 'Meatball Subs',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Meatballs', quantity: 30, unit: 'pieces', cost: 15.00 },
            { name: 'Sub rolls', quantity: 10, unit: 'rolls', cost: 8.00 },
            { name: 'Marinara sauce', quantity: 3, unit: 'cups', cost: 6.00 },
            { name: 'Mozzarella', quantity: 1, unit: 'lb', cost: 4.00 }
        ],
        instructions: '1. Heat meatballs in sauce\n2. Place in rolls and top with cheese\n3. Serve warm',
        prepTime: '30 mins'
    },
    {
        id: 'r30',
        name: 'Chili Dogs',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Hot dogs', quantity: 20, unit: 'hot dogs', cost: 8.00 },
            { name: 'Buns', quantity: 20, unit: 'buns', cost: 6.00 },
            { name: 'Chili', quantity: 4, unit: 'cups', cost: 8.00 }
        ],
        instructions: '1. Cook hot dogs\n2. Top with chili and serve',
        prepTime: '20 mins'
    },
    {
        id: 'r31',
        name: 'Baked Ziti',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ziti pasta', quantity: 3, unit: 'lbs', cost: 6.00 },
            { name: 'Ricotta', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Pasta sauce', quantity: 4, unit: 'jars', cost: 12.00 },
            { name: 'Mozzarella', quantity: 2, unit: 'lbs', cost: 8.00 }
        ],
        instructions: '1. Cook pasta and mix with ricotta and sauce\n2. Top with mozzarella and bake',
        prepTime: '45 mins'
    },
    {
        id: 'r32',
        name: 'Stuffed Peppers',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Bell peppers', quantity: 10, unit: 'peppers', cost: 10.00 },
            { name: 'Ground beef', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Rice', quantity: 2, unit: 'cups', cost: 2.00 },
            { name: 'Tomato sauce', quantity: 2, unit: 'cups', cost: 3.00 }
        ],
        instructions: '1. Mix beef, rice, and sauce\n2. Stuff into peppers and bake until tender',
        prepTime: '1 hr'
    },
    {
        id: 'r33',
        name: 'Lentil Soup',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Lentils', quantity: 4, unit: 'cups', cost: 6.00 },
            { name: 'Carrots', quantity: 2, unit: 'lbs', cost: 3.00 },
            { name: 'Celery', quantity: 1, unit: 'bunch', cost: 2.00 },
            { name: 'Vegetable broth', quantity: 8, unit: 'cups', cost: 6.00 }
        ],
        instructions: '1. Sauté veggies, add lentils and broth\n2. Simmer until lentils are tender',
        prepTime: '40 mins'
    },
    {
        id: 'r34',
        name: 'Pasta Salad',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Pasta', quantity: 3, unit: 'lbs', cost: 6.00 },
            { name: 'Cherry tomatoes', quantity: 2, unit: 'lbs', cost: 6.00 },
            { name: 'Italian dressing', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Olives', quantity: 1, unit: 'jar', cost: 3.00 }
        ],
        instructions: '1. Cook pasta and cool\n2. Toss with veggies and dressing\n3. Chill before serving',
        prepTime: '25 mins'
    },
    {
        id: 'r35',
        name: 'Tuna Salad Sandwiches',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Canned tuna', quantity: 6, unit: 'cans', cost: 9.00 },
            { name: 'Mayonnaise', quantity: 1, unit: 'jar', cost: 3.00 },
            { name: 'Bread', quantity: 20, unit: 'slices', cost: 3.00 }
        ],
        instructions: '1. Mix tuna with mayo\n2. Spread on bread and serve',
        prepTime: '10 mins'
    },
    {
        id: 'r36',
        name: 'Greek Salad',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Cucumber', quantity: 4, unit: 'pcs', cost: 4.00 },
            { name: 'Tomatoes', quantity: 6, unit: 'pcs', cost: 4.00 },
            { name: 'Feta cheese', quantity: 1, unit: 'lb', cost: 6.00 },
            { name: 'Olives', quantity: 1, unit: 'jar', cost: 3.00 }
        ],
        instructions: '1. Chop veggies and toss with feta and olives\n2. Dress lightly and serve',
        prepTime: '15 mins'
    },
    {
        id: 'r37',
        name: 'Couscous & Veggies',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Couscous', quantity: 4, unit: 'cups', cost: 6.00 },
            { name: 'Mixed vegetables', quantity: 6, unit: 'lbs', cost: 12.00 },
            { name: 'Olive oil', quantity: 0.5, unit: 'cup', cost: 2.00 }
        ],
        instructions: '1. Cook couscous and sauté vegetables\n2. Mix together and serve',
        prepTime: '25 mins'
    },
    {
        id: 'r38',
        name: 'PB&J Sandwiches',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Bread slices', quantity: 20, unit: 'slices', cost: 3.00 },
            { name: 'Peanut butter', quantity: 1, unit: 'jar', cost: 3.00 },
            { name: 'Jam', quantity: 1, unit: 'jar', cost: 3.00 }
        ],
        instructions: '1. Spread peanut butter and jam on bread\n2. Cut and serve',
        prepTime: '5 mins'
    },
    {
        id: 'r39',
        name: 'Dutch Oven Casserole',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Egg noodles', quantity: 2, unit: 'lbs', cost: 4.00 },
            { name: 'Cream of mushroom soup', quantity: 4, unit: 'cans', cost: 6.00 },
            { name: 'Cheese', quantity: 1.5, unit: 'lbs', cost: 6.00 }
        ],
        instructions: '1. Brown ground beef in Dutch oven\n2. Cook noodles and mix with soup\n3. Combine with beef and cheese\n4. Bake in Dutch oven over coals for 30 minutes',
        prepTime: '45 mins'
    },
    {
        id: 'r40',
        name: 'Camp Breakfast Pizza',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'English muffins', quantity: 10, unit: 'muffins', cost: 6.00 },
            { name: 'Cream cheese', quantity: 1, unit: 'tub', cost: 3.00 },
            { name: 'Jam or berries', quantity: 2, unit: 'cups', cost: 4.00 }
        ],
        instructions: '1. Toast English muffins\n2. Spread cream cheese on each\n3. Top with jam or fresh berries\n4. Serve warm',
        prepTime: '10 mins'
    },
    {
        id: 'r41',
        name: 'Bananas with S\'mores Filling',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Bananas', quantity: 10, unit: 'bananas', cost: 3.00 },
            { name: 'Chocolate chips', quantity: 2, unit: 'cups', cost: 6.00 },
            { name: 'Marshmallows', quantity: 1, unit: 'bag', cost: 3.00 }
        ],
        instructions: '1. Slice banana lengthwise without peeling completely\n2. Fill with chocolate and marshmallows\n3. Wrap in foil\n4. Heat over campfire 5-7 minutes\n5. Scoop out with spoon and enjoy',
        prepTime: '15 mins'
    },
    {
        id: 'r42',
        name: 'Foil Packet Burritos',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Flour tortillas', quantity: 10, unit: 'large', cost: 4.00 },
            { name: 'Ground beef', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Refried beans', quantity: 3, unit: 'cans', cost: 3.00 },
            { name: 'Shredded cheese', quantity: 2, unit: 'lbs', cost: 8.00 }
        ],
        instructions: '1. Brown ground beef with seasonings\n2. Assemble burritos with beef, beans, and cheese\n3. Wrap individually in foil\n4. Heat on campfire coals for 10-15 minutes',
        prepTime: '30 mins'
    },
    {
        id: 'r43',
        name: 'Campfire Tin Pie',
        category: 'dessert',
        servings: 10,
        ingredients: [
            { name: 'Pie filling (canned)', quantity: 2, unit: 'cans', cost: 6.00 },
            { name: 'Crescent roll dough', quantity: 2, unit: 'tubes', cost: 4.00 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 }
        ],
        instructions: '1. Line aluminum tin with crescent dough\n2. Add pie filling\n3. Top with crescent dough\n4. Cover with foil and place on coals\n5. Cook 15-20 minutes',
        prepTime: '30 mins'
    },
    {
        id: 'r44',
        name: 'Hobo Pack Meals',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Potatoes', quantity: 5, unit: 'lbs', cost: 5.00 },
            { name: 'Cabbage', quantity: 2, unit: 'heads', cost: 4.00 },
            { name: 'Onion', quantity: 3, unit: 'onions', cost: 3.00 }
        ],
        instructions: '1. Dice all vegetables and brown beef\n2. Place ingredients on aluminum foil\n3. Seal foil packets tightly\n4. Cook on campfire coals for 20-25 minutes',
        prepTime: '35 mins'
    },
    {
        id: 'r45',
        name: 'Breakfast Sandwiches',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'English muffins', quantity: 10, unit: 'muffins', cost: 6.00 },
            { name: 'Eggs', quantity: 12, unit: 'eggs', cost: 4.00 },
            { name: 'Canadian bacon', quantity: 1, unit: 'lb', cost: 8.00 },
            { name: 'Cheese', quantity: 0.5, unit: 'lb', cost: 2.00 }
        ],
        instructions: '1. Fry eggs and cook bacon\n2. Toast English muffins\n3. Stack egg, bacon, and cheese on muffin\n4. Serve warm',
        prepTime: '25 mins'
    },
    {
        id: 'r46',
        name: 'Campfire Nachos',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Tortilla chips', quantity: 3, unit: 'bags', cost: 9.00 },
            { name: 'Ground beef', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Shredded cheese', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Jalapeños', quantity: 1, unit: 'jar', cost: 3.00 }
        ],
        instructions: '1. Brown ground beef and season\n2. Layer chips, beef, and cheese on foil\n3. Heat over campfire 5-10 minutes until cheese melts\n4. Add jalapeños and serve',
        prepTime: '20 mins'
    },
    {
        id: 'r47',
        name: 'Campfire Soup',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Beef broth', quantity: 8, unit: 'cups', cost: 4.00 },
            { name: 'Mixed vegetables', quantity: 4, unit: 'lbs', cost: 8.00 },
            { name: 'Beef cubes', quantity: 2, unit: 'lbs', cost: 10.00 }
        ],
        instructions: '1. Bring broth to boil in large pot\n2. Add beef and vegetables\n3. Simmer over campfire for 45-60 minutes\n4. Season to taste and serve',
        prepTime: '1.5 hrs'
    },
    {
        id: 'r48',
        name: 'Toast & Camp Jam',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Bread', quantity: 1, unit: 'loaf', cost: 3.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 },
            { name: 'Jam', quantity: 1, unit: 'jar', cost: 3.00 }
        ],
        instructions: '1. Toast bread over campfire on sticks\n2. Spread with butter and jam\n3. Serve immediately',
        prepTime: '15 mins'
    },
    {
        id: 'r49',
        name: 'Campfire Chili Ramen',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Ramen noodles', quantity: 10, unit: 'packages', cost: 5.00 },
            { name: 'Canned chili', quantity: 5, unit: 'cans', cost: 10.00 },
            { name: 'Cheese', quantity: 1, unit: 'lb', cost: 4.00 }
        ],
        instructions: '1. Cook ramen in boiling water\n2. Heat chili in separate pot\n3. Combine ramen and chili\n4. Top with cheese and serve',
        prepTime: '15 mins'
    },
    {
        id: 'r50',
        name: 'Scout Trail Mix',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Mixed nuts', quantity: 2, unit: 'lbs', cost: 12.00 },
            { name: 'Dried fruit', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Chocolate chips', quantity: 1, unit: 'cup', cost: 3.00 }
        ],
        instructions: '1. Mix nuts, fruit, and chocolate chips\n2. Package in individual portions\n3. Perfect for hiking and outdoor activities',
        prepTime: '5 mins'
    },
    {
        id: 'r51',
        name: 'Campfire Hot Chocolate',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Milk', quantity: 4, unit: 'gallons', cost: 12.00 },
            { name: 'Hot chocolate mix', quantity: 2, unit: 'boxes', cost: 6.00 },
            { name: 'Marshmallows', quantity: 2, unit: 'bags', cost: 6.00 }
        ],
        instructions: '1. Heat milk in large pot over campfire\n2. Stir in hot chocolate mix\n3. Top with marshmallows\n4. Serve warm',
        prepTime: '15 mins'
    },
    {
        id: 'r52',
        name: 'Breakfast Baked Beans',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Baked beans', quantity: 6, unit: 'cans', cost: 6.00 },
            { name: 'Bacon', quantity: 2, unit: 'lbs', cost: 12.00 },
            { name: 'Eggs', quantity: 10, unit: 'eggs', cost: 3.00 }
        ],
        instructions: '1. Cook bacon in Dutch oven\n2. Add beans and heat through\n3. Fry eggs and serve on top\n4. Great campfire meal for hearty appetites',
        prepTime: '30 mins'
    },
    {
        id: 'r53',
        name: 'Taco Bar',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 4, unit: 'lbs', cost: 20.00 },
            { name: 'Taco shells', quantity: 20, unit: 'shells', cost: 4.00 },
            { name: 'Lettuce', quantity: 2, unit: 'heads', cost: 4.00 },
            { name: 'Tomatoes', quantity: 6, unit: 'tomatoes', cost: 4.00 },
            { name: 'Cheese', quantity: 2, unit: 'lbs', cost: 8.00 }
        ],
        instructions: '1. Brown ground beef with taco seasoning\n2. Prepare all toppings\n3. Set up taco bar for scouts to build their own\n4. Everyone loves making their perfect taco',
        prepTime: '30 mins'
    },
    {
        id: 'r54',
        name: 'Campfire Cornbread',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Cornbread mix', quantity: 3, unit: 'boxes', cost: 5.00 },
            { name: 'Eggs', quantity: 6, unit: 'eggs', cost: 2.00 },
            { name: 'Milk', quantity: 2, unit: 'cups', cost: 1.50 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 }
        ],
        instructions: '1. Mix cornbread batter\n2. Pour into greased Dutch oven or cast iron\n3. Bake over coals for 25-30 minutes\n4. Serve warm with butter and jam',
        prepTime: '40 mins'
    },
    {
        id: 'r55',
        name: 'Easy Camping Pasta',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Pasta', quantity: 3, unit: 'lbs', cost: 6.00 },
            { name: 'Marinara sauce', quantity: 3, unit: 'jars', cost: 9.00 },
            { name: 'Ground beef', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Bread', quantity: 1, unit: 'loaf', cost: 3.00 }
        ],
        instructions: '1. Boil pasta in large pot\n2. Brown beef and mix with sauce\n3. Combine pasta with sauce\n4. Toast bread slices and serve alongside',
        prepTime: '35 mins'
    },

    // ==================== NEW RECIPES (r56-r155) ====================

    // BREAKFAST RECIPES
    {
        id: 'r56',
        name: 'Cinnamon Roll Skillet',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Canned cinnamon rolls', quantity: 3, unit: 'cans', cost: 12.00 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Cream cheese frosting', quantity: 1, unit: 'tub', cost: 3.00 }
        ],
        instructions: '1. Grease Dutch oven or large skillet with butter\n2. Arrange cinnamon rolls in a single layer\n3. Cover and cook over low coals 20-25 minutes\n4. Drizzle frosting on top and serve warm',
        prepTime: '30 mins'
    },
    {
        id: 'r57',
        name: 'Campfire Hash Browns',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Frozen hash browns', quantity: 3, unit: 'lbs', cost: 6.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 },
            { name: 'Salt & pepper', quantity: 1, unit: 'set', cost: 1.00 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 }
        ],
        instructions: '1. Melt butter in large cast iron skillet\n2. Dice onion and sauté until soft\n3. Add hash browns and spread evenly\n4. Cook until golden, flip sections, cook other side\n5. Season with salt and pepper',
        prepTime: '25 mins'
    },
    {
        id: 'r58',
        name: 'Egg-in-a-Hole Toast',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Bread', quantity: 1, unit: 'loaf', cost: 3.00 },
            { name: 'Eggs', quantity: 10, unit: 'eggs', cost: 3.00 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Salt & pepper', quantity: 1, unit: 'set', cost: 1.00 }
        ],
        instructions: '1. Cut a hole in center of each bread slice with a cup\n2. Butter both sides of bread\n3. Place on hot griddle, crack egg into hole\n4. Cook until egg sets, flip and cook other side\n5. Season and serve',
        prepTime: '20 mins'
    },
    {
        id: 'r59',
        name: 'Campfire Banana Boats',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Bananas', quantity: 10, unit: 'bananas', cost: 5.00 },
            { name: 'Chocolate chips', quantity: 1, unit: 'bag', cost: 3.00 },
            { name: 'Mini marshmallows', quantity: 1, unit: 'bag', cost: 2.00 },
            { name: 'Granola', quantity: 2, unit: 'cups', cost: 3.00 },
            { name: 'Aluminum foil', quantity: 1, unit: 'roll', cost: 5.00 }
        ],
        instructions: '1. Slice bananas lengthwise without cutting through bottom peel\n2. Stuff with chocolate chips and marshmallows\n3. Wrap in foil\n4. Place on coals for 5-7 minutes\n5. Top with granola and eat with spoon',
        prepTime: '15 mins'
    },
    {
        id: 'r60',
        name: 'Mountain Man Breakfast',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Frozen hash browns', quantity: 2, unit: 'lbs', cost: 4.00 },
            { name: 'Eggs', quantity: 12, unit: 'eggs', cost: 4.00 },
            { name: 'Sausage links', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Bell peppers', quantity: 2, unit: 'peppers', cost: 2.00 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 }
        ],
        instructions: '1. Brown sausage in Dutch oven, set aside\n2. Cook hash browns until crispy\n3. Add diced peppers and onion, cook 3 minutes\n4. Scramble eggs and pour over hash browns\n5. Add sausage back, top with cheese\n6. Cover until cheese melts',
        prepTime: '35 mins'
    },
    {
        id: 'r61',
        name: 'Breakfast Quesadillas',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Tortillas', quantity: 10, unit: 'large', cost: 4.00 },
            { name: 'Eggs', quantity: 12, unit: 'eggs', cost: 4.00 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Cooked bacon bits', quantity: 1, unit: 'bag', cost: 5.00 },
            { name: 'Salsa', quantity: 1, unit: 'jar', cost: 3.00 }
        ],
        instructions: '1. Scramble eggs in skillet\n2. Place tortilla on griddle\n3. Add cheese, scrambled eggs, and bacon\n4. Fold tortilla and cook until golden on each side\n5. Serve with salsa',
        prepTime: '25 mins'
    },
    {
        id: 'r62',
        name: 'Campfire Donuts',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Canned biscuit dough', quantity: 3, unit: 'cans', cost: 6.00 },
            { name: 'Vegetable oil', quantity: 2, unit: 'cups', cost: 3.00 },
            { name: 'Sugar', quantity: 1, unit: 'cup', cost: 1.00 },
            { name: 'Cinnamon', quantity: 2, unit: 'tbsp', cost: 1.00 }
        ],
        instructions: '1. Heat oil in Dutch oven to 350F\n2. Poke hole in center of each biscuit\n3. Fry 1-2 minutes per side until golden\n4. Mix cinnamon and sugar in bag\n5. Toss warm donuts in cinnamon sugar',
        prepTime: '20 mins'
    },
    {
        id: 'r63',
        name: 'Cowboy Coffee Cake',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Yellow cake mix', quantity: 1, unit: 'box', cost: 3.00 },
            { name: 'Eggs', quantity: 3, unit: 'eggs', cost: 1.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 },
            { name: 'Brown sugar', quantity: 0.5, unit: 'cup', cost: 1.00 },
            { name: 'Cinnamon', quantity: 2, unit: 'tbsp', cost: 1.00 },
            { name: 'Chopped pecans', quantity: 0.5, unit: 'cup', cost: 3.00 }
        ],
        instructions: '1. Mix cake batter per box directions\n2. Pour into greased Dutch oven\n3. Mix brown sugar, cinnamon, and pecans\n4. Sprinkle streusel on top\n5. Bake with coals above and below 25-30 minutes',
        prepTime: '40 mins'
    },
    {
        id: 'r64',
        name: 'Overnight Camp Oats',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Rolled oats', quantity: 5, unit: 'cups', cost: 4.00 },
            { name: 'Milk', quantity: 5, unit: 'cups', cost: 4.00 },
            { name: 'Honey', quantity: 0.5, unit: 'cup', cost: 3.00 },
            { name: 'Peanut butter', quantity: 1, unit: 'cup', cost: 3.00 },
            { name: 'Raisins', quantity: 1, unit: 'cup', cost: 2.00 }
        ],
        instructions: '1. Night before: mix oats and milk in sealed containers\n2. Add honey and stir\n3. Refrigerate in cooler overnight\n4. Morning: top with peanut butter and raisins\n5. Serve cold or warm on stove',
        prepTime: '10 mins'
    },
    {
        id: 'r65',
        name: 'Sausage Gravy & Biscuits',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Breakfast sausage', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Flour', quantity: 0.5, unit: 'cup', cost: 1.00 },
            { name: 'Milk', quantity: 4, unit: 'cups', cost: 3.00 },
            { name: 'Canned biscuits', quantity: 2, unit: 'cans', cost: 4.00 },
            { name: 'Salt & pepper', quantity: 1, unit: 'set', cost: 1.00 }
        ],
        instructions: '1. Brown sausage in skillet, breaking into crumbles\n2. Add flour and stir 2 minutes\n3. Slowly add milk, stirring constantly\n4. Cook until gravy thickens\n5. Bake biscuits in Dutch oven\n6. Split biscuits and ladle gravy on top',
        prepTime: '35 mins'
    },
    {
        id: 'r66',
        name: 'Campfire Breakfast Skewers',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Sausage links', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Pineapple chunks', quantity: 2, unit: 'cans', cost: 4.00 },
            { name: 'Pancake mix', quantity: 2, unit: 'cups', cost: 3.00 },
            { name: 'Maple syrup', quantity: 1, unit: 'bottle', cost: 5.00 },
            { name: 'Skewers', quantity: 10, unit: 'skewers', cost: 2.00 }
        ],
        instructions: '1. Cook sausage links and cut into chunks\n2. Thread sausage and pineapple on skewers alternating\n3. Make small pancake balls from thick batter, cook on griddle\n4. Add pancake balls to skewers\n5. Drizzle with maple syrup',
        prepTime: '30 mins'
    },
    {
        id: 'r67',
        name: 'Camp Granola Bars',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Oats', quantity: 3, unit: 'cups', cost: 3.00 },
            { name: 'Honey', quantity: 0.5, unit: 'cup', cost: 3.00 },
            { name: 'Peanut butter', quantity: 0.5, unit: 'cup', cost: 2.00 },
            { name: 'Chocolate chips', quantity: 0.5, unit: 'cup', cost: 2.00 },
            { name: 'Dried cranberries', quantity: 0.5, unit: 'cup', cost: 2.00 }
        ],
        instructions: '1. Mix oats, honey, and peanut butter until combined\n2. Fold in chocolate chips and cranberries\n3. Press into foil-lined pan\n4. Chill in cooler for 2 hours\n5. Cut into bars and serve',
        prepTime: '15 mins'
    },

    // LUNCH RECIPES
    {
        id: 'r68',
        name: 'Campfire Grilled Cheese Deluxe',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Bread', quantity: 1, unit: 'loaf', cost: 3.00 },
            { name: 'American cheese', quantity: 20, unit: 'slices', cost: 5.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 },
            { name: 'Tomato', quantity: 3, unit: 'tomatoes', cost: 2.00 },
            { name: 'Cooked bacon', quantity: 1, unit: 'lb', cost: 7.00 }
        ],
        instructions: '1. Butter bread slices on outside\n2. Layer cheese, tomato slices, and bacon\n3. Cook on griddle or pie iron over coals\n4. Flip when golden, cook other side\n5. Cut diagonally and serve',
        prepTime: '20 mins'
    },
    {
        id: 'r69',
        name: 'Chicken Salad Pitas',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Canned chicken', quantity: 5, unit: 'cans', cost: 12.00 },
            { name: 'Mayonnaise', quantity: 1, unit: 'cup', cost: 3.00 },
            { name: 'Celery', quantity: 3, unit: 'stalks', cost: 1.50 },
            { name: 'Pita bread', quantity: 10, unit: 'pitas', cost: 4.00 },
            { name: 'Lettuce', quantity: 1, unit: 'head', cost: 2.00 }
        ],
        instructions: '1. Drain chicken and flake with fork\n2. Dice celery finely\n3. Mix chicken, mayo, and celery\n4. Stuff pita halves with lettuce and chicken salad\n5. Serve chilled',
        prepTime: '15 mins'
    },
    {
        id: 'r70',
        name: 'Camp Ramen Upgrade',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Ramen noodle packs', quantity: 10, unit: 'packs', cost: 5.00 },
            { name: 'Eggs', quantity: 10, unit: 'eggs', cost: 3.00 },
            { name: 'Green onions', quantity: 1, unit: 'bunch', cost: 1.50 },
            { name: 'Soy sauce', quantity: 1, unit: 'bottle', cost: 2.50 },
            { name: 'Frozen corn', quantity: 1, unit: 'bag', cost: 2.00 }
        ],
        instructions: '1. Boil water and cook ramen noodles\n2. Add seasoning packets and soy sauce\n3. Drop eggs into broth and poach\n4. Add corn and heat through\n5. Top with sliced green onions',
        prepTime: '15 mins'
    },
    {
        id: 'r71',
        name: 'BBQ Pulled Chicken Sandwiches',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Canned chicken', quantity: 5, unit: 'cans', cost: 12.00 },
            { name: 'BBQ sauce', quantity: 2, unit: 'cups', cost: 4.00 },
            { name: 'Hamburger buns', quantity: 10, unit: 'buns', cost: 4.00 },
            { name: 'Coleslaw mix', quantity: 1, unit: 'bag', cost: 3.00 },
            { name: 'Ranch dressing', quantity: 0.5, unit: 'cup', cost: 2.00 }
        ],
        instructions: '1. Drain chicken and shred\n2. Mix chicken with BBQ sauce in pot\n3. Heat until warm and bubbly\n4. Toss coleslaw with ranch\n5. Pile chicken on buns and top with slaw',
        prepTime: '15 mins'
    },
    {
        id: 'r72',
        name: 'Campfire Pizza Bagels',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Bagels', quantity: 10, unit: 'bagels', cost: 5.00 },
            { name: 'Pizza sauce', quantity: 1, unit: 'jar', cost: 3.00 },
            { name: 'Shredded mozzarella', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Pepperoni', quantity: 1, unit: 'pack', cost: 4.00 },
            { name: 'Aluminum foil', quantity: 1, unit: 'roll', cost: 5.00 }
        ],
        instructions: '1. Split bagels in half\n2. Spread pizza sauce on each half\n3. Top with cheese and pepperoni\n4. Wrap in foil\n5. Place on grill grate 5-8 minutes until cheese melts',
        prepTime: '15 mins'
    },
    {
        id: 'r73',
        name: 'Hobo Stew',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Canned beef stew', quantity: 4, unit: 'cans', cost: 12.00 },
            { name: 'Canned corn', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Canned green beans', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Crackers', quantity: 2, unit: 'sleeves', cost: 3.00 }
        ],
        instructions: '1. Open all cans and pour into large pot\n2. Heat over fire stirring occasionally\n3. Simmer for 15 minutes\n4. Serve hot with crackers on the side',
        prepTime: '20 mins'
    },
    {
        id: 'r74',
        name: 'Chicken Noodle Soup',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Canned chicken broth', quantity: 6, unit: 'cans', cost: 9.00 },
            { name: 'Egg noodles', quantity: 1, unit: 'lb', cost: 2.00 },
            { name: 'Canned chicken', quantity: 3, unit: 'cans', cost: 7.00 },
            { name: 'Carrots', quantity: 3, unit: 'carrots', cost: 1.50 },
            { name: 'Celery', quantity: 3, unit: 'stalks', cost: 1.50 }
        ],
        instructions: '1. Pour broth into large pot and bring to boil\n2. Dice carrots and celery, add to pot\n3. Cook 5 minutes, add noodles\n4. Cook noodles per package time\n5. Add drained chicken and heat through',
        prepTime: '25 mins'
    },
    {
        id: 'r75',
        name: 'Veggie & Hummus Wraps',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Tortillas', quantity: 10, unit: 'large', cost: 4.00 },
            { name: 'Hummus', quantity: 2, unit: 'tubs', cost: 6.00 },
            { name: 'Cucumbers', quantity: 2, unit: 'cucumbers', cost: 2.00 },
            { name: 'Shredded carrots', quantity: 1, unit: 'bag', cost: 2.00 },
            { name: 'Lettuce', quantity: 1, unit: 'head', cost: 2.00 }
        ],
        instructions: '1. Spread hummus on each tortilla\n2. Slice cucumbers thinly\n3. Layer lettuce, carrots, and cucumbers\n4. Roll up tightly and cut in half\n5. Wrap in foil for grab-and-go',
        prepTime: '10 mins'
    },
    {
        id: 'r76',
        name: 'Camp Corn Dogs',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Hot dogs', quantity: 10, unit: 'hot dogs', cost: 5.00 },
            { name: 'Cornbread mix', quantity: 2, unit: 'boxes', cost: 4.00 },
            { name: 'Eggs', quantity: 2, unit: 'eggs', cost: 1.00 },
            { name: 'Milk', quantity: 0.5, unit: 'cup', cost: 0.50 },
            { name: 'Vegetable oil', quantity: 2, unit: 'cups', cost: 3.00 },
            { name: 'Wooden sticks', quantity: 10, unit: 'sticks', cost: 1.00 }
        ],
        instructions: '1. Mix cornbread batter (thick consistency)\n2. Insert sticks into hot dogs\n3. Dip hot dogs in batter to coat\n4. Heat oil in Dutch oven\n5. Fry until golden brown, about 3 minutes each',
        prepTime: '25 mins'
    },
    {
        id: 'r77',
        name: 'Italian Sub Sandwiches',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Sub rolls', quantity: 10, unit: 'rolls', cost: 6.00 },
            { name: 'Deli ham', quantity: 1, unit: 'lb', cost: 6.00 },
            { name: 'Deli salami', quantity: 0.5, unit: 'lb', cost: 4.00 },
            { name: 'Provolone cheese', quantity: 10, unit: 'slices', cost: 4.00 },
            { name: 'Lettuce', quantity: 1, unit: 'head', cost: 2.00 },
            { name: 'Italian dressing', quantity: 1, unit: 'bottle', cost: 3.00 }
        ],
        instructions: '1. Slice sub rolls lengthwise\n2. Layer ham, salami, and cheese\n3. Add shredded lettuce\n4. Drizzle with Italian dressing\n5. Wrap in foil until ready to eat',
        prepTime: '15 mins'
    },
    {
        id: 'r78',
        name: 'Camp Fried Rice',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Instant rice', quantity: 4, unit: 'cups', cost: 4.00 },
            { name: 'Eggs', quantity: 6, unit: 'eggs', cost: 2.00 },
            { name: 'Soy sauce', quantity: 3, unit: 'tbsp', cost: 1.50 },
            { name: 'Frozen mixed vegetables', quantity: 2, unit: 'bags', cost: 4.00 },
            { name: 'Vegetable oil', quantity: 2, unit: 'tbsp', cost: 0.50 }
        ],
        instructions: '1. Cook rice per package directions and set aside\n2. Heat oil in large skillet, scramble eggs\n3. Add frozen vegetables, cook until heated\n4. Add rice and soy sauce\n5. Stir-fry until everything is well mixed and hot',
        prepTime: '25 mins'
    },
    {
        id: 'r79',
        name: 'Sausage & Pepper Hoagies',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Italian sausages', quantity: 10, unit: 'links', cost: 12.00 },
            { name: 'Bell peppers', quantity: 4, unit: 'peppers', cost: 4.00 },
            { name: 'Onions', quantity: 2, unit: 'onions', cost: 2.00 },
            { name: 'Hoagie rolls', quantity: 10, unit: 'rolls', cost: 5.00 },
            { name: 'Olive oil', quantity: 2, unit: 'tbsp', cost: 1.00 }
        ],
        instructions: '1. Grill sausages over campfire until cooked through\n2. Slice peppers and onions\n3. Sauté peppers and onions in oil until soft\n4. Place sausage in hoagie roll\n5. Top with peppers and onions',
        prepTime: '30 mins'
    },
    {
        id: 'r80',
        name: 'Campfire Bean & Cheese Burritos',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Tortillas', quantity: 10, unit: 'large', cost: 4.00 },
            { name: 'Canned refried beans', quantity: 3, unit: 'cans', cost: 4.50 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Salsa', quantity: 1, unit: 'jar', cost: 3.00 },
            { name: 'Sour cream', quantity: 1, unit: 'container', cost: 2.50 }
        ],
        instructions: '1. Heat refried beans in pot\n2. Warm tortillas on griddle\n3. Spread beans on tortilla, add cheese\n4. Roll up and place seam-down on griddle\n5. Cook until crispy, serve with salsa and sour cream',
        prepTime: '15 mins'
    },
    {
        id: 'r81',
        name: 'Ham & Cheese Pinwheels',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Tortillas', quantity: 5, unit: 'large', cost: 2.00 },
            { name: 'Deli ham', quantity: 1, unit: 'lb', cost: 6.00 },
            { name: 'Cream cheese', quantity: 8, unit: 'oz', cost: 3.00 },
            { name: 'Cheddar cheese', quantity: 10, unit: 'slices', cost: 3.00 },
            { name: 'Lettuce', quantity: 1, unit: 'head', cost: 2.00 }
        ],
        instructions: '1. Spread cream cheese on each tortilla\n2. Layer ham, cheddar, and lettuce\n3. Roll tightly into a log\n4. Slice into 1-inch rounds\n5. Secure with toothpicks if needed',
        prepTime: '10 mins'
    },
    {
        id: 'r82',
        name: 'Camp Taco Soup',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Taco seasoning', quantity: 2, unit: 'packets', cost: 2.00 },
            { name: 'Canned corn', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Canned black beans', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Canned diced tomatoes', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Tortilla chips', quantity: 1, unit: 'bag', cost: 3.00 },
            { name: 'Shredded cheese', quantity: 0.5, unit: 'lb', cost: 2.00 }
        ],
        instructions: '1. Brown beef in Dutch oven, drain fat\n2. Add taco seasoning with 1 cup water\n3. Add corn, beans, and tomatoes (with juice)\n4. Simmer 20 minutes\n5. Serve in bowls topped with chips and cheese',
        prepTime: '30 mins'
    },

    // DINNER RECIPES
    {
        id: 'r83',
        name: 'Dutch Oven Lasagna',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Lasagna noodles (no-boil)', quantity: 1, unit: 'box', cost: 3.00 },
            { name: 'Ground beef', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Ricotta cheese', quantity: 15, unit: 'oz', cost: 4.00 },
            { name: 'Shredded mozzarella', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Marinara sauce', quantity: 2, unit: 'jars', cost: 6.00 }
        ],
        instructions: '1. Brown beef, drain, mix with marinara\n2. Layer sauce, noodles, ricotta, and mozzarella in Dutch oven\n3. Repeat layers 3 times\n4. Top with remaining cheese\n5. Bake with coals above and below for 45 minutes',
        prepTime: '60 mins'
    },
    {
        id: 'r84',
        name: 'Campfire Jambalaya',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Smoked sausage', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Instant rice', quantity: 4, unit: 'cups', cost: 4.00 },
            { name: 'Canned diced tomatoes', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Chicken broth', quantity: 4, unit: 'cups', cost: 3.00 },
            { name: 'Cajun seasoning', quantity: 3, unit: 'tbsp', cost: 2.00 },
            { name: 'Bell pepper', quantity: 2, unit: 'peppers', cost: 2.00 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 }
        ],
        instructions: '1. Slice sausage and brown in Dutch oven\n2. Add diced peppers and onion, cook 5 minutes\n3. Add tomatoes, broth, and Cajun seasoning\n4. Bring to boil, add rice\n5. Cover and simmer 15-20 minutes until rice is tender',
        prepTime: '35 mins'
    },
    {
        id: 'r85',
        name: 'Foil Packet Salmon',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Salmon fillets', quantity: 10, unit: 'fillets', cost: 30.00 },
            { name: 'Lemon', quantity: 3, unit: 'lemons', cost: 2.00 },
            { name: 'Garlic butter', quantity: 0.5, unit: 'lb', cost: 3.00 },
            { name: 'Asparagus', quantity: 2, unit: 'bunches', cost: 6.00 },
            { name: 'Aluminum foil', quantity: 1, unit: 'roll', cost: 5.00 }
        ],
        instructions: '1. Place salmon fillet on foil sheet\n2. Top with garlic butter and lemon slices\n3. Arrange asparagus alongside\n4. Seal foil packet tightly\n5. Cook over coals 12-15 minutes until salmon flakes',
        prepTime: '25 mins'
    },
    {
        id: 'r86',
        name: 'Campfire Shepherd\'s Pie',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Instant mashed potatoes', quantity: 2, unit: 'boxes', cost: 4.00 },
            { name: 'Frozen mixed vegetables', quantity: 2, unit: 'bags', cost: 4.00 },
            { name: 'Beef gravy', quantity: 2, unit: 'cans', cost: 3.00 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 }
        ],
        instructions: '1. Brown beef in Dutch oven, drain fat\n2. Add vegetables and gravy, stir to combine\n3. Prepare instant mashed potatoes\n4. Spread potatoes over meat mixture\n5. Top with cheese, cover and cook 20 minutes',
        prepTime: '40 mins'
    },
    {
        id: 'r87',
        name: 'Teriyaki Chicken Skewers',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken breast', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Teriyaki sauce', quantity: 1, unit: 'bottle', cost: 4.00 },
            { name: 'Pineapple chunks', quantity: 2, unit: 'cans', cost: 4.00 },
            { name: 'Bell peppers', quantity: 3, unit: 'peppers', cost: 3.00 },
            { name: 'Instant rice', quantity: 3, unit: 'cups', cost: 3.00 },
            { name: 'Wooden skewers', quantity: 20, unit: 'skewers', cost: 2.00 }
        ],
        instructions: '1. Cut chicken into 1-inch cubes\n2. Marinate chicken in teriyaki sauce 30 minutes\n3. Thread chicken, pineapple, and peppers on skewers\n4. Grill over campfire, turning often, 10-12 minutes\n5. Serve over rice',
        prepTime: '45 mins'
    },
    {
        id: 'r88',
        name: 'Dutch Oven Pot Roast',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chuck roast', quantity: 4, unit: 'lbs', cost: 20.00 },
            { name: 'Potatoes', quantity: 5, unit: 'lbs', cost: 5.00 },
            { name: 'Carrots', quantity: 2, unit: 'lbs', cost: 3.00 },
            { name: 'Onions', quantity: 2, unit: 'onions', cost: 2.00 },
            { name: 'Beef broth', quantity: 2, unit: 'cans', cost: 3.00 },
            { name: 'Onion soup mix', quantity: 2, unit: 'packets', cost: 2.00 }
        ],
        instructions: '1. Season roast and sear all sides in Dutch oven\n2. Add broth and onion soup mix\n3. Quarter potatoes, chunk carrots and onions\n4. Add vegetables around roast\n5. Cook with coals above and below 2-3 hours',
        prepTime: '180 mins'
    },
    {
        id: 'r89',
        name: 'Campfire Enchiladas',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Tortillas', quantity: 10, unit: 'large', cost: 4.00 },
            { name: 'Canned chicken', quantity: 3, unit: 'cans', cost: 7.00 },
            { name: 'Enchilada sauce', quantity: 2, unit: 'cans', cost: 4.00 },
            { name: 'Shredded cheese', quantity: 1.5, unit: 'lbs', cost: 6.00 },
            { name: 'Sour cream', quantity: 1, unit: 'container', cost: 2.50 }
        ],
        instructions: '1. Mix chicken with half the cheese and some sauce\n2. Roll filling in tortillas\n3. Place seam-down in Dutch oven\n4. Pour remaining sauce over top\n5. Cover with cheese, bake 25 minutes with coals',
        prepTime: '35 mins'
    },
    {
        id: 'r90',
        name: 'Campfire Burgers',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground beef patties', quantity: 10, unit: 'patties', cost: 15.00 },
            { name: 'Hamburger buns', quantity: 10, unit: 'buns', cost: 4.00 },
            { name: 'Cheese slices', quantity: 10, unit: 'slices', cost: 3.00 },
            { name: 'Lettuce', quantity: 1, unit: 'head', cost: 2.00 },
            { name: 'Tomato', quantity: 3, unit: 'tomatoes', cost: 2.00 },
            { name: 'Ketchup & mustard', quantity: 1, unit: 'set', cost: 4.00 }
        ],
        instructions: '1. Form patties and season with salt & pepper\n2. Grill over campfire 4-5 minutes per side\n3. Add cheese in last minute\n4. Toast buns on grill edge\n5. Assemble with lettuce, tomato, and condiments',
        prepTime: '25 mins'
    },
    {
        id: 'r91',
        name: 'One-Pot Camp Chili Mac',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Elbow macaroni', quantity: 1, unit: 'lb', cost: 2.00 },
            { name: 'Canned chili beans', quantity: 2, unit: 'cans', cost: 3.00 },
            { name: 'Canned diced tomatoes', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Chili powder', quantity: 3, unit: 'tbsp', cost: 1.00 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 }
        ],
        instructions: '1. Brown beef in Dutch oven, drain fat\n2. Add tomatoes, beans, and 3 cups water\n3. Bring to boil, add macaroni\n4. Stir in chili powder\n5. Simmer 15 minutes until pasta is tender\n6. Top with cheese',
        prepTime: '30 mins'
    },
    {
        id: 'r92',
        name: 'Grilled Chicken Drumsticks',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken drumsticks', quantity: 20, unit: 'drumsticks', cost: 12.00 },
            { name: 'BBQ sauce', quantity: 1, unit: 'bottle', cost: 4.00 },
            { name: 'Garlic powder', quantity: 2, unit: 'tbsp', cost: 1.00 },
            { name: 'Corn on the cob', quantity: 10, unit: 'ears', cost: 5.00 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 }
        ],
        instructions: '1. Season drumsticks with garlic powder, salt, pepper\n2. Grill over medium coals, turning every 5 minutes\n3. Brush with BBQ sauce last 10 minutes\n4. Wrap corn in foil with butter\n5. Grill corn alongside chicken 15 minutes',
        prepTime: '40 mins'
    },
    {
        id: 'r93',
        name: 'Campfire Fried Chicken Tenders',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken tenders', quantity: 3, unit: 'lbs', cost: 12.00 },
            { name: 'Flour', quantity: 2, unit: 'cups', cost: 1.00 },
            { name: 'Eggs', quantity: 3, unit: 'eggs', cost: 1.00 },
            { name: 'Breadcrumbs', quantity: 2, unit: 'cups', cost: 2.00 },
            { name: 'Vegetable oil', quantity: 3, unit: 'cups', cost: 4.00 },
            { name: 'Honey mustard', quantity: 1, unit: 'bottle', cost: 3.00 }
        ],
        instructions: '1. Set up breading station: flour, beaten eggs, breadcrumbs\n2. Coat chicken in flour, egg, then breadcrumbs\n3. Heat oil in Dutch oven to 350F\n4. Fry tenders 4-5 minutes until golden\n5. Drain on paper towels, serve with honey mustard',
        prepTime: '35 mins'
    },
    {
        id: 'r94',
        name: 'Dutch Oven Pizza',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Pizza dough', quantity: 2, unit: 'lbs', cost: 5.00 },
            { name: 'Pizza sauce', quantity: 1, unit: 'jar', cost: 3.00 },
            { name: 'Shredded mozzarella', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Pepperoni', quantity: 1, unit: 'pack', cost: 4.00 },
            { name: 'Italian sausage', quantity: 1, unit: 'lb', cost: 5.00 }
        ],
        instructions: '1. Brown sausage and set aside\n2. Press dough into greased Dutch oven\n3. Spread sauce over dough\n4. Add cheese, pepperoni, and sausage\n5. Bake with lots of coals on lid 20-25 minutes',
        prepTime: '35 mins'
    },
    {
        id: 'r95',
        name: 'Campfire Meatloaf',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Breadcrumbs', quantity: 1, unit: 'cup', cost: 1.50 },
            { name: 'Eggs', quantity: 2, unit: 'eggs', cost: 1.00 },
            { name: 'Ketchup', quantity: 0.5, unit: 'cup', cost: 1.50 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 },
            { name: 'Potatoes', quantity: 3, unit: 'lbs', cost: 3.00 }
        ],
        instructions: '1. Mix beef, breadcrumbs, eggs, diced onion, salt, pepper\n2. Form into loaf shape in Dutch oven\n3. Spread ketchup on top\n4. Place quartered potatoes around meatloaf\n5. Cook with coals 45-60 minutes',
        prepTime: '75 mins'
    },
    {
        id: 'r96',
        name: 'Thai Peanut Noodles',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Spaghetti', quantity: 2, unit: 'lbs', cost: 4.00 },
            { name: 'Peanut butter', quantity: 1, unit: 'cup', cost: 3.00 },
            { name: 'Soy sauce', quantity: 0.5, unit: 'cup', cost: 2.00 },
            { name: 'Lime', quantity: 3, unit: 'limes', cost: 1.50 },
            { name: 'Brown sugar', quantity: 3, unit: 'tbsp', cost: 0.50 },
            { name: 'Green onions', quantity: 1, unit: 'bunch', cost: 1.50 },
            { name: 'Peanuts', quantity: 0.5, unit: 'cup', cost: 2.50 }
        ],
        instructions: '1. Cook spaghetti, drain and reserve some water\n2. Whisk peanut butter, soy sauce, lime juice, brown sugar\n3. Thin sauce with pasta water as needed\n4. Toss noodles with sauce\n5. Top with chopped peanuts and green onions',
        prepTime: '25 mins'
    },
    {
        id: 'r97',
        name: 'Campfire Philly Cheesesteaks',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Shaved beef steak', quantity: 3, unit: 'lbs', cost: 18.00 },
            { name: 'Hoagie rolls', quantity: 10, unit: 'rolls', cost: 6.00 },
            { name: 'Provolone cheese', quantity: 10, unit: 'slices', cost: 4.00 },
            { name: 'Bell peppers', quantity: 3, unit: 'peppers', cost: 3.00 },
            { name: 'Onions', quantity: 2, unit: 'onions', cost: 2.00 }
        ],
        instructions: '1. Slice peppers and onions, sauté in oil until soft\n2. Push veggies to side, cook steak in skillet\n3. Season with salt and pepper\n4. Combine steak and veggies\n5. Load into hoagie rolls, top with provolone\n6. Wrap in foil and warm until cheese melts',
        prepTime: '30 mins'
    },
    {
        id: 'r98',
        name: 'Campfire Shrimp Boil',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Shrimp (shell-on)', quantity: 3, unit: 'lbs', cost: 20.00 },
            { name: 'Smoked sausage', quantity: 2, unit: 'lbs', cost: 8.00 },
            { name: 'Corn on the cob', quantity: 10, unit: 'ears', cost: 5.00 },
            { name: 'Red potatoes', quantity: 3, unit: 'lbs', cost: 4.00 },
            { name: 'Old Bay seasoning', quantity: 3, unit: 'tbsp', cost: 3.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 }
        ],
        instructions: '1. Boil large pot of water with Old Bay\n2. Add halved potatoes, cook 10 minutes\n3. Add corn halves and sausage chunks, cook 5 minutes\n4. Add shrimp, cook 3-4 minutes until pink\n5. Drain and dump on table lined with foil\n6. Serve with melted butter',
        prepTime: '30 mins'
    },
    {
        id: 'r99',
        name: 'Campfire Tacos al Pastor',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Pork shoulder (sliced)', quantity: 3, unit: 'lbs', cost: 12.00 },
            { name: 'Pineapple', quantity: 1, unit: 'whole', cost: 3.00 },
            { name: 'Corn tortillas', quantity: 20, unit: 'tortillas', cost: 3.00 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 },
            { name: 'Cilantro', quantity: 1, unit: 'bunch', cost: 1.00 },
            { name: 'Lime', quantity: 3, unit: 'limes', cost: 1.50 },
            { name: 'Adobo seasoning', quantity: 3, unit: 'tbsp', cost: 2.00 }
        ],
        instructions: '1. Season pork with adobo and grill until cooked\n2. Grill pineapple rings until charred\n3. Chop pork and pineapple into small pieces\n4. Warm tortillas on grill\n5. Top with pork, pineapple, diced onion, cilantro, and lime',
        prepTime: '45 mins'
    },
    {
        id: 'r100',
        name: 'Dutch Oven Chicken & Dumplings',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken thighs', quantity: 3, unit: 'lbs', cost: 10.00 },
            { name: 'Chicken broth', quantity: 6, unit: 'cups', cost: 4.00 },
            { name: 'Biscuit mix', quantity: 2, unit: 'cups', cost: 2.00 },
            { name: 'Milk', quantity: 0.75, unit: 'cup', cost: 1.00 },
            { name: 'Frozen mixed vegetables', quantity: 1, unit: 'bag', cost: 2.00 },
            { name: 'Cream of chicken soup', quantity: 2, unit: 'cans', cost: 3.00 }
        ],
        instructions: '1. Boil chicken in broth until cooked, shred meat\n2. Return chicken to broth, add soup and vegetables\n3. Mix biscuit mix with milk to form dough\n4. Drop spoonfuls of dough on top of stew\n5. Cover and simmer 15 minutes until dumplings are fluffy',
        prepTime: '45 mins'
    },
    {
        id: 'r101',
        name: 'Campfire Bratwurst & Kraut',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Bratwursts', quantity: 10, unit: 'links', cost: 12.00 },
            { name: 'Sauerkraut', quantity: 2, unit: 'cans', cost: 4.00 },
            { name: 'Brat buns', quantity: 10, unit: 'buns', cost: 4.00 },
            { name: 'Mustard', quantity: 1, unit: 'bottle', cost: 2.00 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 }
        ],
        instructions: '1. Grill bratwursts over campfire until browned and cooked\n2. Slice onion into rings and grill alongside\n3. Warm sauerkraut in pot\n4. Place brats in buns\n5. Top with kraut, grilled onions, and mustard',
        prepTime: '25 mins'
    },
    {
        id: 'r102',
        name: 'Campfire Chicken Parmesan',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken breasts', quantity: 10, unit: 'breasts', cost: 20.00 },
            { name: 'Breadcrumbs', quantity: 2, unit: 'cups', cost: 2.00 },
            { name: 'Eggs', quantity: 3, unit: 'eggs', cost: 1.00 },
            { name: 'Marinara sauce', quantity: 2, unit: 'jars', cost: 6.00 },
            { name: 'Mozzarella', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Parmesan', quantity: 0.5, unit: 'cup', cost: 3.00 },
            { name: 'Spaghetti', quantity: 2, unit: 'lbs', cost: 4.00 }
        ],
        instructions: '1. Bread chicken: dip in egg, then breadcrumbs mixed with Parmesan\n2. Pan-fry in oil until golden and cooked through\n3. Place in Dutch oven, cover with marinara and mozzarella\n4. Bake until cheese is melted\n5. Cook spaghetti and serve chicken on top',
        prepTime: '45 mins'
    },
    {
        id: 'r103',
        name: 'Simple Camp Curry',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken breast', quantity: 3, unit: 'lbs', cost: 15.00 },
            { name: 'Curry sauce (jarred)', quantity: 2, unit: 'jars', cost: 7.00 },
            { name: 'Instant rice', quantity: 4, unit: 'cups', cost: 4.00 },
            { name: 'Canned chickpeas', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Naan bread', quantity: 10, unit: 'pieces', cost: 6.00 }
        ],
        instructions: '1. Cube chicken and brown in Dutch oven\n2. Add curry sauce and drained chickpeas\n3. Simmer 20 minutes until chicken is cooked through\n4. Cook rice per package directions\n5. Serve curry over rice with warm naan',
        prepTime: '35 mins'
    },
    {
        id: 'r104',
        name: 'Foil Packet Steak & Potatoes',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Sirloin steak', quantity: 3, unit: 'lbs', cost: 24.00 },
            { name: 'Potatoes', quantity: 3, unit: 'lbs', cost: 3.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 },
            { name: 'Steak seasoning', quantity: 3, unit: 'tbsp', cost: 2.00 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 },
            { name: 'Aluminum foil', quantity: 1, unit: 'roll', cost: 5.00 }
        ],
        instructions: '1. Cut steak into 1-inch cubes, dice potatoes small\n2. Divide steak and potatoes onto foil sheets\n3. Add butter, sliced onion, and seasoning to each\n4. Seal foil packets tightly\n5. Cook on coals 15-20 minutes, flipping halfway',
        prepTime: '30 mins'
    },
    {
        id: 'r105',
        name: 'Campfire Goulash',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground beef', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Elbow macaroni', quantity: 1, unit: 'lb', cost: 2.00 },
            { name: 'Canned diced tomatoes', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Tomato sauce', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 },
            { name: 'Italian seasoning', quantity: 2, unit: 'tbsp', cost: 1.00 }
        ],
        instructions: '1. Brown beef and diced onion in Dutch oven\n2. Add tomatoes, sauce, and 2 cups water\n3. Bring to boil, add macaroni and seasoning\n4. Stir well, cover and simmer 15 minutes\n5. Stir occasionally until pasta is tender',
        prepTime: '30 mins'
    },
    {
        id: 'r106',
        name: 'Grilled Pork Chops & Applesauce',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Pork chops', quantity: 10, unit: 'chops', cost: 18.00 },
            { name: 'Applesauce', quantity: 2, unit: 'jars', cost: 4.00 },
            { name: 'Garlic powder', quantity: 2, unit: 'tbsp', cost: 1.00 },
            { name: 'Baked beans', quantity: 2, unit: 'cans', cost: 3.00 },
            { name: 'Corn on the cob', quantity: 10, unit: 'ears', cost: 5.00 }
        ],
        instructions: '1. Season pork chops with garlic powder, salt, pepper\n2. Grill over medium heat 5-6 minutes per side\n3. Wrap corn in foil and grill alongside\n4. Heat baked beans in pot\n5. Serve pork chops with applesauce, corn, and beans',
        prepTime: '30 mins'
    },
    {
        id: 'r107',
        name: 'Campfire Tuna Casserole',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Egg noodles', quantity: 1, unit: 'lb', cost: 2.00 },
            { name: 'Canned tuna', quantity: 4, unit: 'cans', cost: 6.00 },
            { name: 'Cream of mushroom soup', quantity: 2, unit: 'cans', cost: 3.00 },
            { name: 'Frozen peas', quantity: 1, unit: 'bag', cost: 2.00 },
            { name: 'Shredded cheddar', quantity: 1, unit: 'cup', cost: 2.00 },
            { name: 'Crushed chips', quantity: 1, unit: 'cup', cost: 2.00 }
        ],
        instructions: '1. Cook noodles, drain\n2. Mix noodles, drained tuna, soup, and peas in Dutch oven\n3. Top with cheese and crushed chips\n4. Cover and cook with coals 20 minutes\n5. Let stand 5 minutes before serving',
        prepTime: '35 mins'
    },
    {
        id: 'r108',
        name: 'Dutch Oven Chicken Pot Pie',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Canned chicken', quantity: 4, unit: 'cans', cost: 10.00 },
            { name: 'Frozen mixed vegetables', quantity: 2, unit: 'bags', cost: 4.00 },
            { name: 'Cream of chicken soup', quantity: 2, unit: 'cans', cost: 3.00 },
            { name: 'Milk', quantity: 0.5, unit: 'cup', cost: 0.50 },
            { name: 'Canned biscuits', quantity: 2, unit: 'cans', cost: 4.00 }
        ],
        instructions: '1. Mix chicken, vegetables, soup, and milk in Dutch oven\n2. Heat until bubbly\n3. Flatten biscuits and place on top\n4. Cover and bake with coals on lid 20-25 minutes\n5. Biscuits should be golden and filling bubbly',
        prepTime: '35 mins'
    },
    {
        id: 'r109',
        name: 'Hawaiian BBQ Chicken',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken thighs', quantity: 3, unit: 'lbs', cost: 10.00 },
            { name: 'BBQ sauce', quantity: 1, unit: 'cup', cost: 3.00 },
            { name: 'Pineapple rings', quantity: 1, unit: 'can', cost: 2.00 },
            { name: 'Instant rice', quantity: 3, unit: 'cups', cost: 3.00 },
            { name: 'Teriyaki sauce', quantity: 0.5, unit: 'cup', cost: 2.00 }
        ],
        instructions: '1. Mix BBQ and teriyaki sauces\n2. Grill chicken thighs, basting with sauce\n3. Grill pineapple rings alongside\n4. Cook rice per package\n5. Serve chicken and pineapple over rice with extra sauce',
        prepTime: '35 mins'
    },
    {
        id: 'r110',
        name: 'Dutch Oven Beef Stroganoff',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Stew beef', quantity: 3, unit: 'lbs', cost: 18.00 },
            { name: 'Egg noodles', quantity: 1, unit: 'lb', cost: 2.00 },
            { name: 'Cream of mushroom soup', quantity: 2, unit: 'cans', cost: 3.00 },
            { name: 'Sour cream', quantity: 1, unit: 'container', cost: 2.50 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 },
            { name: 'Beef broth', quantity: 2, unit: 'cups', cost: 2.00 }
        ],
        instructions: '1. Brown beef and diced onion in Dutch oven\n2. Add broth and mushroom soup\n3. Simmer 30 minutes until beef is tender\n4. Cook noodles separately, drain\n5. Stir in sour cream off heat\n6. Serve over noodles',
        prepTime: '45 mins'
    },
    {
        id: 'r111',
        name: 'Camp Chicken Alfredo',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Fettuccine', quantity: 2, unit: 'lbs', cost: 4.00 },
            { name: 'Chicken breast', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Alfredo sauce (jarred)', quantity: 2, unit: 'jars', cost: 6.00 },
            { name: 'Parmesan cheese', quantity: 0.5, unit: 'cup', cost: 3.00 },
            { name: 'Garlic bread', quantity: 2, unit: 'loaves', cost: 5.00 }
        ],
        instructions: '1. Cook fettuccine, drain\n2. Grill or pan-cook chicken, slice into strips\n3. Heat Alfredo sauce in pot\n4. Toss pasta with sauce and chicken\n5. Top with Parmesan, serve with garlic bread',
        prepTime: '30 mins'
    },
    {
        id: 'r112',
        name: 'Campfire Sweet Potato Chili',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Ground turkey', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Sweet potatoes', quantity: 3, unit: 'lbs', cost: 4.00 },
            { name: 'Black beans', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Canned diced tomatoes', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Chili powder', quantity: 3, unit: 'tbsp', cost: 1.00 },
            { name: 'Cumin', quantity: 1, unit: 'tbsp', cost: 0.50 }
        ],
        instructions: '1. Peel and dice sweet potatoes small\n2. Brown turkey in Dutch oven\n3. Add sweet potatoes, beans, tomatoes, and spices\n4. Add 2 cups water\n5. Simmer 30 minutes until sweet potatoes are tender',
        prepTime: '40 mins'
    },

    // SNACK / CRACKER BARREL RECIPES
    {
        id: 'r113',
        name: 'Campfire Popcorn',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Popcorn kernels', quantity: 1, unit: 'cup', cost: 2.00 },
            { name: 'Vegetable oil', quantity: 3, unit: 'tbsp', cost: 0.50 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Salt', quantity: 1, unit: 'tsp', cost: 0.25 },
            { name: 'Heavy duty aluminum foil', quantity: 1, unit: 'sheet', cost: 0.50 }
        ],
        instructions: '1. Make a foil pouch with kernels and oil\n2. Seal tightly leaving room for expansion\n3. Hold over campfire shaking constantly\n4. When popping slows, remove from heat\n5. Open carefully, add melted butter and salt',
        prepTime: '10 mins'
    },
    {
        id: 'r114',
        name: 'Ants on a Log',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Celery', quantity: 10, unit: 'stalks', cost: 3.00 },
            { name: 'Peanut butter', quantity: 1, unit: 'jar', cost: 4.00 },
            { name: 'Raisins', quantity: 1, unit: 'box', cost: 2.00 }
        ],
        instructions: '1. Wash celery and cut into 4-inch sticks\n2. Fill celery groove with peanut butter\n3. Place raisins on top of peanut butter\n4. Arrange on plate and serve',
        prepTime: '10 mins'
    },
    {
        id: 'r115',
        name: 'Campfire Baked Apples',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Apples', quantity: 10, unit: 'apples', cost: 8.00 },
            { name: 'Brown sugar', quantity: 0.5, unit: 'cup', cost: 1.00 },
            { name: 'Cinnamon', quantity: 2, unit: 'tbsp', cost: 1.00 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Granola', quantity: 1, unit: 'cup', cost: 2.00 },
            { name: 'Aluminum foil', quantity: 1, unit: 'roll', cost: 5.00 }
        ],
        instructions: '1. Core apples leaving bottom intact\n2. Fill with brown sugar, cinnamon, butter, and granola\n3. Wrap each apple in foil\n4. Place on coals for 15-20 minutes\n5. Carefully unwrap and eat with spoon',
        prepTime: '25 mins'
    },
    {
        id: 'r116',
        name: 'Fruit & Cheese Platter',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Apples', quantity: 4, unit: 'apples', cost: 3.00 },
            { name: 'Grapes', quantity: 2, unit: 'lbs', cost: 5.00 },
            { name: 'Cheddar cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Crackers', quantity: 2, unit: 'sleeves', cost: 3.00 }
        ],
        instructions: '1. Slice apples and cheese into pieces\n2. Wash grapes and separate into clusters\n3. Arrange on a large plate or cutting board\n4. Fan crackers around the edges\n5. Serve immediately',
        prepTime: '10 mins'
    },
    {
        id: 'r117',
        name: 'Campfire Cinnamon Twists',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Crescent roll dough', quantity: 2, unit: 'cans', cost: 5.00 },
            { name: 'Sugar', quantity: 0.5, unit: 'cup', cost: 0.50 },
            { name: 'Cinnamon', quantity: 3, unit: 'tbsp', cost: 1.00 },
            { name: 'Butter (melted)', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Sticks', quantity: 10, unit: 'green sticks', cost: 0.00 }
        ],
        instructions: '1. Unroll crescent dough and cut into strips\n2. Wrap strips spiral-style around green sticks\n3. Hold over campfire, rotating slowly\n4. Cook until golden brown\n5. Brush with butter and roll in cinnamon sugar',
        prepTime: '15 mins'
    },
    {
        id: 'r118',
        name: 'No-Bake Energy Bites',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Oats', quantity: 2, unit: 'cups', cost: 2.00 },
            { name: 'Peanut butter', quantity: 1, unit: 'cup', cost: 3.00 },
            { name: 'Honey', quantity: 0.5, unit: 'cup', cost: 3.00 },
            { name: 'Mini chocolate chips', quantity: 0.5, unit: 'cup', cost: 2.00 },
            { name: 'Flaxseed', quantity: 0.25, unit: 'cup', cost: 1.00 }
        ],
        instructions: '1. Mix all ingredients in a large bowl\n2. Refrigerate in cooler for 30 minutes\n3. Roll into 1-inch balls\n4. Store in container in cooler\n5. Grab and go for a quick energy boost',
        prepTime: '15 mins'
    },
    {
        id: 'r119',
        name: 'Campfire Pretzels & Cheese Dip',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Soft pretzel bites (frozen)', quantity: 2, unit: 'bags', cost: 6.00 },
            { name: 'Velveeta cheese', quantity: 1, unit: 'lb', cost: 5.00 },
            { name: 'Milk', quantity: 0.5, unit: 'cup', cost: 0.50 }
        ],
        instructions: '1. Warm pretzel bites in foil on grill\n2. Cube Velveeta and melt in small pot with milk\n3. Stir cheese until smooth\n4. Serve pretzels with warm cheese dip\n5. Keep cheese warm on edge of fire',
        prepTime: '15 mins'
    },
    {
        id: 'r120',
        name: 'Campfire Apple Crisp',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Canned apple pie filling', quantity: 2, unit: 'cans', cost: 5.00 },
            { name: 'Oats', quantity: 1, unit: 'cup', cost: 1.00 },
            { name: 'Brown sugar', quantity: 0.5, unit: 'cup', cost: 1.00 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Cinnamon', quantity: 1, unit: 'tbsp', cost: 0.50 }
        ],
        instructions: '1. Pour pie filling into Dutch oven\n2. Mix oats, brown sugar, cold butter, and cinnamon\n3. Crumble topping over filling\n4. Bake with coals above and below 25 minutes\n5. Serve warm',
        prepTime: '35 mins'
    },
    {
        id: 'r121',
        name: 'Cowboy Caviar',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Canned black beans', quantity: 1, unit: 'can', cost: 1.00 },
            { name: 'Canned corn', quantity: 1, unit: 'can', cost: 1.00 },
            { name: 'Diced tomatoes', quantity: 2, unit: 'tomatoes', cost: 1.50 },
            { name: 'Red onion', quantity: 0.5, unit: 'onion', cost: 0.50 },
            { name: 'Cilantro', quantity: 1, unit: 'bunch', cost: 1.00 },
            { name: 'Lime', quantity: 2, unit: 'limes', cost: 1.00 },
            { name: 'Tortilla chips', quantity: 2, unit: 'bags', cost: 5.00 }
        ],
        instructions: '1. Drain and rinse beans and corn\n2. Dice tomatoes and red onion\n3. Chop cilantro\n4. Mix all together with lime juice\n5. Serve with tortilla chips',
        prepTime: '10 mins'
    },
    {
        id: 'r122',
        name: 'Chocolate Fondue',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Chocolate chips', quantity: 2, unit: 'bags', cost: 6.00 },
            { name: 'Heavy cream', quantity: 1, unit: 'cup', cost: 3.00 },
            { name: 'Strawberries', quantity: 2, unit: 'lbs', cost: 6.00 },
            { name: 'Marshmallows', quantity: 1, unit: 'bag', cost: 3.00 },
            { name: 'Graham crackers', quantity: 1, unit: 'box', cost: 3.00 }
        ],
        instructions: '1. Melt chocolate chips with cream in pot over low heat\n2. Stir until smooth\n3. Wash and dry strawberries\n4. Break graham crackers into dipping pieces\n5. Dip fruit, marshmallows, and crackers into chocolate',
        prepTime: '15 mins'
    },
    {
        id: 'r123',
        name: 'Campfire Banana Split',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Bananas', quantity: 10, unit: 'bananas', cost: 5.00 },
            { name: 'Ice cream cups', quantity: 10, unit: 'cups', cost: 8.00 },
            { name: 'Chocolate syrup', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Whipped cream', quantity: 1, unit: 'can', cost: 3.00 },
            { name: 'Cherries', quantity: 1, unit: 'jar', cost: 3.00 }
        ],
        instructions: '1. Split bananas lengthwise\n2. Place in bowls or foil boats\n3. Add ice cream scoops\n4. Drizzle with chocolate syrup\n5. Top with whipped cream and a cherry',
        prepTime: '10 mins'
    },
    {
        id: 'r124',
        name: 'Dutch Oven Peach Cobbler',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Canned peaches', quantity: 2, unit: 'large cans', cost: 6.00 },
            { name: 'Yellow cake mix', quantity: 1, unit: 'box', cost: 3.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 },
            { name: 'Cinnamon', quantity: 1, unit: 'tbsp', cost: 0.50 }
        ],
        instructions: '1. Pour peaches with juice into Dutch oven\n2. Sprinkle dry cake mix evenly over peaches\n3. Slice butter and place on top\n4. Dust with cinnamon\n5. Bake with coals above and below 30-35 minutes until golden',
        prepTime: '40 mins'
    },
    {
        id: 'r125',
        name: 'Veggie Sticks & Ranch',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Carrots', quantity: 1, unit: 'lb', cost: 2.00 },
            { name: 'Celery', quantity: 6, unit: 'stalks', cost: 2.00 },
            { name: 'Bell peppers', quantity: 2, unit: 'peppers', cost: 2.00 },
            { name: 'Cucumbers', quantity: 2, unit: 'cucumbers', cost: 2.00 },
            { name: 'Ranch dressing', quantity: 1, unit: 'bottle', cost: 3.00 }
        ],
        instructions: '1. Wash and peel carrots, cut into sticks\n2. Cut celery into sticks\n3. Slice peppers and cucumbers into strips\n4. Arrange on a platter\n5. Serve with ranch dressing for dipping',
        prepTime: '10 mins'
    },
    {
        id: 'r126',
        name: 'Scout Snack Mix',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Chex cereal', quantity: 4, unit: 'cups', cost: 3.00 },
            { name: 'Pretzels', quantity: 2, unit: 'cups', cost: 2.00 },
            { name: 'Mixed nuts', quantity: 1, unit: 'cup', cost: 3.00 },
            { name: 'M&Ms', quantity: 1, unit: 'bag', cost: 3.00 },
            { name: 'Goldfish crackers', quantity: 2, unit: 'cups', cost: 2.00 }
        ],
        instructions: '1. Pour all ingredients into a large bag or bowl\n2. Mix gently until combined\n3. Divide into individual snack bags\n4. Store in dry place\n5. Hand out for trail snacking',
        prepTime: '5 mins'
    },
    {
        id: 'r127',
        name: 'Campfire Quesadilla Bites',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Tortillas', quantity: 5, unit: 'large', cost: 2.00 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Salsa', quantity: 1, unit: 'jar', cost: 3.00 }
        ],
        instructions: '1. Butter one side of each tortilla\n2. Place butter-side down on griddle\n3. Sprinkle cheese on half\n4. Fold and cook until golden, flip\n5. Cut into triangles and serve with salsa',
        prepTime: '15 mins'
    },
    {
        id: 'r128',
        name: 'Pigs in a Blanket',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Little smokies sausages', quantity: 2, unit: 'packs', cost: 8.00 },
            { name: 'Crescent roll dough', quantity: 2, unit: 'cans', cost: 5.00 },
            { name: 'Ketchup', quantity: 1, unit: 'bottle', cost: 2.00 },
            { name: 'Mustard', quantity: 1, unit: 'bottle', cost: 2.00 }
        ],
        instructions: '1. Unroll crescent dough and cut into small triangles\n2. Wrap each sausage in dough triangle\n3. Place in Dutch oven\n4. Bake with coals 15-20 minutes until golden\n5. Serve with ketchup and mustard',
        prepTime: '25 mins'
    },
    {
        id: 'r129',
        name: 'Frozen Fruit Pops',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Juice boxes (assorted)', quantity: 10, unit: 'boxes', cost: 5.00 },
            { name: 'Wooden craft sticks', quantity: 10, unit: 'sticks', cost: 1.00 }
        ],
        instructions: '1. Night before: poke sticks through juice box straw holes\n2. Place upright in freezer or deep cooler with ice\n3. Freeze overnight\n4. Peel away box when ready to eat\n5. Enjoy as frozen treat on hot days',
        prepTime: '5 mins'
    },
    {
        id: 'r130',
        name: 'Camp Rice Krispy Treats',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Rice Krispies cereal', quantity: 6, unit: 'cups', cost: 3.00 },
            { name: 'Marshmallows', quantity: 1, unit: 'bag', cost: 3.00 },
            { name: 'Butter', quantity: 3, unit: 'tbsp', cost: 1.00 }
        ],
        instructions: '1. Melt butter in pot over low heat\n2. Add marshmallows and stir until melted\n3. Remove from heat, stir in cereal\n4. Press into greased foil-lined pan\n5. Cool and cut into squares',
        prepTime: '15 mins'
    },
    {
        id: 'r131',
        name: 'Loaded Campfire Fries',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Frozen fries', quantity: 3, unit: 'lbs', cost: 6.00 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Bacon bits', quantity: 1, unit: 'bag', cost: 4.00 },
            { name: 'Sour cream', quantity: 1, unit: 'container', cost: 2.50 },
            { name: 'Green onions', quantity: 1, unit: 'bunch', cost: 1.00 },
            { name: 'Vegetable oil', quantity: 2, unit: 'cups', cost: 3.00 }
        ],
        instructions: '1. Fry frozen fries in oil in Dutch oven until crispy\n2. Drain on paper towels\n3. Pile fries on foil-lined tray\n4. Top with cheese and place near fire to melt\n5. Add bacon bits, sour cream, and green onions',
        prepTime: '25 mins'
    },
    {
        id: 'r132',
        name: 'Campfire Brownies',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Brownie mix', quantity: 1, unit: 'box', cost: 3.00 },
            { name: 'Eggs', quantity: 2, unit: 'eggs', cost: 1.00 },
            { name: 'Vegetable oil', quantity: 0.5, unit: 'cup', cost: 1.00 },
            { name: 'Water', quantity: 0.25, unit: 'cup', cost: 0.00 }
        ],
        instructions: '1. Mix brownie batter per box directions\n2. Pour into greased and foil-lined Dutch oven\n3. Bake with coals above and below 25-30 minutes\n4. Test with toothpick for doneness\n5. Cool slightly and cut into squares',
        prepTime: '40 mins'
    },

    // MORE BREAKFAST
    {
        id: 'r133',
        name: 'Campfire Frittata',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Eggs', quantity: 18, unit: 'eggs', cost: 6.00 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Diced ham', quantity: 1, unit: 'lb', cost: 5.00 },
            { name: 'Bell pepper', quantity: 1, unit: 'pepper', cost: 1.00 },
            { name: 'Onion', quantity: 1, unit: 'onion', cost: 1.00 },
            { name: 'Milk', quantity: 0.5, unit: 'cup', cost: 0.50 }
        ],
        instructions: '1. Sauté diced pepper and onion in buttered Dutch oven\n2. Add ham and cook 2 minutes\n3. Beat eggs with milk and pour over\n4. Sprinkle cheese on top\n5. Cover and cook with coals 20 minutes until set',
        prepTime: '30 mins'
    },
    {
        id: 'r134',
        name: 'Campfire Crepes',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Flour', quantity: 2, unit: 'cups', cost: 1.00 },
            { name: 'Eggs', quantity: 4, unit: 'eggs', cost: 1.50 },
            { name: 'Milk', quantity: 2, unit: 'cups', cost: 1.50 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Nutella', quantity: 1, unit: 'jar', cost: 5.00 },
            { name: 'Strawberries', quantity: 1, unit: 'lb', cost: 3.00 },
            { name: 'Powdered sugar', quantity: 0.5, unit: 'cup', cost: 1.00 }
        ],
        instructions: '1. Mix flour, eggs, milk, and melted butter into thin batter\n2. Heat greased griddle\n3. Pour thin layer of batter, swirl to spread\n4. Cook until edges curl, flip briefly\n5. Fill with Nutella and sliced strawberries, dust with sugar',
        prepTime: '30 mins'
    },

    // MORE LUNCH
    {
        id: 'r135',
        name: 'Campfire Chili Cheese Dogs',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Hot dogs', quantity: 10, unit: 'hot dogs', cost: 5.00 },
            { name: 'Hot dog buns', quantity: 10, unit: 'buns', cost: 4.00 },
            { name: 'Canned chili', quantity: 2, unit: 'cans', cost: 4.00 },
            { name: 'Shredded cheese', quantity: 0.5, unit: 'lb', cost: 2.00 },
            { name: 'Diced onion', quantity: 0.5, unit: 'cup', cost: 0.50 }
        ],
        instructions: '1. Grill hot dogs over campfire\n2. Heat chili in pot\n3. Place dogs in buns\n4. Ladle chili over top\n5. Sprinkle with cheese and diced onion',
        prepTime: '15 mins'
    },
    {
        id: 'r136',
        name: 'Chicken Tortilla Soup',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Canned chicken', quantity: 3, unit: 'cans', cost: 7.00 },
            { name: 'Chicken broth', quantity: 6, unit: 'cups', cost: 4.00 },
            { name: 'Canned diced tomatoes', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Canned black beans', quantity: 1, unit: 'can', cost: 1.00 },
            { name: 'Canned corn', quantity: 1, unit: 'can', cost: 1.00 },
            { name: 'Tortilla strips', quantity: 1, unit: 'bag', cost: 3.00 },
            { name: 'Shredded cheese', quantity: 0.5, unit: 'lb', cost: 2.00 }
        ],
        instructions: '1. Pour broth into large pot and bring to boil\n2. Add chicken, tomatoes, beans, and corn\n3. Simmer 15 minutes\n4. Ladle into bowls\n5. Top with tortilla strips and cheese',
        prepTime: '25 mins'
    },
    {
        id: 'r137',
        name: 'Camp Flatbread Pizzas',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Naan bread', quantity: 10, unit: 'pieces', cost: 8.00 },
            { name: 'Pizza sauce', quantity: 1, unit: 'jar', cost: 3.00 },
            { name: 'Shredded mozzarella', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Pepperoni', quantity: 1, unit: 'pack', cost: 4.00 }
        ],
        instructions: '1. Spread pizza sauce on each naan\n2. Top with cheese and pepperoni\n3. Place on grill grate over medium heat\n4. Cover with foil tent if possible\n5. Cook 5-7 minutes until cheese melts',
        prepTime: '15 mins'
    },

    // MORE DINNER
    {
        id: 'r138',
        name: 'Camp Spaghetti Carbonara',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Spaghetti', quantity: 2, unit: 'lbs', cost: 4.00 },
            { name: 'Bacon', quantity: 1, unit: 'lb', cost: 7.00 },
            { name: 'Eggs', quantity: 6, unit: 'eggs', cost: 2.00 },
            { name: 'Parmesan cheese', quantity: 1, unit: 'cup', cost: 4.00 },
            { name: 'Garlic', quantity: 4, unit: 'cloves', cost: 0.50 },
            { name: 'Black pepper', quantity: 1, unit: 'tbsp', cost: 0.50 }
        ],
        instructions: '1. Cook spaghetti, reserve 1 cup pasta water\n2. Cook bacon until crispy, chop\n3. Whisk eggs with Parmesan\n4. Toss hot pasta with bacon and garlic\n5. Remove from heat, quickly stir in egg mixture\n6. Add pasta water to loosen, season with pepper',
        prepTime: '25 mins'
    },
    {
        id: 'r139',
        name: 'Dutch Oven BBQ Ribs',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Pork ribs', quantity: 5, unit: 'lbs', cost: 25.00 },
            { name: 'BBQ sauce', quantity: 2, unit: 'bottles', cost: 8.00 },
            { name: 'Brown sugar', quantity: 0.25, unit: 'cup', cost: 0.50 },
            { name: 'Apple cider vinegar', quantity: 0.25, unit: 'cup', cost: 1.00 },
            { name: 'Garlic powder', quantity: 2, unit: 'tbsp', cost: 1.00 },
            { name: 'Cornbread mix', quantity: 1, unit: 'box', cost: 2.00 }
        ],
        instructions: '1. Season ribs with garlic powder, salt, pepper\n2. Place in Dutch oven with vinegar and brown sugar\n3. Cook with coals 2 hours, turning occasionally\n4. Add BBQ sauce in last 30 minutes\n5. Prepare cornbread on the side\n6. Serve ribs with cornbread',
        prepTime: '150 mins'
    },
    {
        id: 'r140',
        name: 'Campfire Chicken Fried Rice',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Instant rice', quantity: 4, unit: 'cups', cost: 4.00 },
            { name: 'Chicken breast', quantity: 2, unit: 'lbs', cost: 10.00 },
            { name: 'Eggs', quantity: 4, unit: 'eggs', cost: 1.50 },
            { name: 'Soy sauce', quantity: 0.5, unit: 'cup', cost: 2.00 },
            { name: 'Frozen peas & carrots', quantity: 1, unit: 'bag', cost: 2.00 },
            { name: 'Sesame oil', quantity: 2, unit: 'tbsp', cost: 1.50 }
        ],
        instructions: '1. Cook rice ahead of time and let cool\n2. Dice and cook chicken in oil, set aside\n3. Scramble eggs, set aside\n4. Stir-fry vegetables 3 minutes\n5. Add rice, chicken, eggs, soy sauce, and sesame oil\n6. Stir-fry until heated through',
        prepTime: '35 mins'
    },

    // MORE SNACKS
    {
        id: 'r141',
        name: 'Campfire Caramel Corn',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Popped popcorn', quantity: 10, unit: 'cups', cost: 3.00 },
            { name: 'Butter', quantity: 0.5, unit: 'cup', cost: 3.00 },
            { name: 'Brown sugar', quantity: 1, unit: 'cup', cost: 1.50 },
            { name: 'Corn syrup', quantity: 0.25, unit: 'cup', cost: 1.00 },
            { name: 'Baking soda', quantity: 0.5, unit: 'tsp', cost: 0.25 }
        ],
        instructions: '1. Pop popcorn and spread in large pan\n2. Melt butter, brown sugar, and corn syrup in pot\n3. Boil 5 minutes without stirring\n4. Remove from heat, stir in baking soda\n5. Pour over popcorn and toss to coat',
        prepTime: '20 mins'
    },
    {
        id: 'r142',
        name: 'Campfire Cobbler Cups',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Canned cherry pie filling', quantity: 1, unit: 'can', cost: 3.00 },
            { name: 'Canned apple pie filling', quantity: 1, unit: 'can', cost: 3.00 },
            { name: 'Granola', quantity: 2, unit: 'cups', cost: 3.00 },
            { name: 'Whipped cream', quantity: 1, unit: 'can', cost: 3.00 }
        ],
        instructions: '1. Warm pie fillings in pots over fire\n2. Scoop into cups or bowls\n3. Let scouts choose cherry or apple\n4. Top with granola crumble\n5. Add whipped cream on top',
        prepTime: '10 mins'
    },
    {
        id: 'r143',
        name: 'Campfire Cheese Fries',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Frozen fries', quantity: 3, unit: 'lbs', cost: 6.00 },
            { name: 'Velveeta cheese', quantity: 1, unit: 'lb', cost: 5.00 },
            { name: 'Milk', quantity: 0.25, unit: 'cup', cost: 0.25 },
            { name: 'Vegetable oil', quantity: 2, unit: 'cups', cost: 3.00 },
            { name: 'Jalapenos (pickled)', quantity: 0.5, unit: 'jar', cost: 2.00 }
        ],
        instructions: '1. Fry frozen fries in oil until crispy\n2. Melt Velveeta with milk, stirring until smooth\n3. Pile fries on plate\n4. Pour cheese sauce over fries\n5. Top with pickled jalapenos if desired',
        prepTime: '20 mins'
    },

    // ADDITIONAL VARIETY RECIPES
    {
        id: 'r144',
        name: 'Breakfast Potato Boats',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Large potatoes', quantity: 10, unit: 'potatoes', cost: 5.00 },
            { name: 'Eggs', quantity: 10, unit: 'eggs', cost: 3.00 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Bacon bits', quantity: 1, unit: 'bag', cost: 4.00 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Aluminum foil', quantity: 1, unit: 'roll', cost: 5.00 }
        ],
        instructions: '1. Wrap potatoes in foil and bake in coals 45 minutes\n2. Slice top off each potato, scoop out some\n3. Crack egg into each potato\n4. Add cheese and bacon bits\n5. Re-wrap in foil and cook 10 more minutes',
        prepTime: '60 mins'
    },
    {
        id: 'r145',
        name: 'Campfire Waffles',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Waffle mix', quantity: 3, unit: 'cups', cost: 4.00 },
            { name: 'Eggs', quantity: 4, unit: 'eggs', cost: 1.50 },
            { name: 'Milk', quantity: 2, unit: 'cups', cost: 1.50 },
            { name: 'Butter', quantity: 0.25, unit: 'lb', cost: 1.50 },
            { name: 'Syrup', quantity: 1, unit: 'bottle', cost: 5.00 },
            { name: 'Whipped cream', quantity: 1, unit: 'can', cost: 3.00 }
        ],
        instructions: '1. Mix waffle batter per directions\n2. Heat camp waffle iron over fire\n3. Pour batter and cook until golden\n4. Serve with butter, syrup, and whipped cream\n5. Can also top with fresh fruit',
        prepTime: '30 mins'
    },
    {
        id: 'r146',
        name: 'Campfire Stuffed French Toast',
        category: 'breakfast',
        servings: 10,
        ingredients: [
            { name: 'Thick bread', quantity: 1, unit: 'loaf', cost: 4.00 },
            { name: 'Cream cheese', quantity: 8, unit: 'oz', cost: 3.00 },
            { name: 'Eggs', quantity: 6, unit: 'eggs', cost: 2.00 },
            { name: 'Milk', quantity: 1, unit: 'cup', cost: 1.00 },
            { name: 'Cinnamon', quantity: 2, unit: 'tbsp', cost: 1.00 },
            { name: 'Jam', quantity: 1, unit: 'jar', cost: 3.00 },
            { name: 'Powdered sugar', quantity: 0.5, unit: 'cup', cost: 1.00 }
        ],
        instructions: '1. Cut bread into thick slices, cut pocket in each\n2. Stuff with cream cheese and jam\n3. Beat eggs, milk, and cinnamon\n4. Dip stuffed bread in egg mixture\n5. Cook on buttered griddle until golden on both sides\n6. Dust with powdered sugar',
        prepTime: '25 mins'
    },
    {
        id: 'r147',
        name: 'Camp Chicken Wraps',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Canned chicken', quantity: 4, unit: 'cans', cost: 10.00 },
            { name: 'Tortillas', quantity: 10, unit: 'large', cost: 4.00 },
            { name: 'Ranch dressing', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Lettuce', quantity: 1, unit: 'head', cost: 2.00 },
            { name: 'Tomatoes', quantity: 2, unit: 'tomatoes', cost: 1.50 },
            { name: 'Shredded cheese', quantity: 0.5, unit: 'lb', cost: 2.00 }
        ],
        instructions: '1. Drain chicken and shred\n2. Mix chicken with ranch dressing\n3. Shred lettuce and dice tomatoes\n4. Lay out tortillas, add chicken mixture\n5. Top with lettuce, tomato, and cheese\n6. Roll up and serve',
        prepTime: '10 mins'
    },
    {
        id: 'r148',
        name: 'Campfire Egg Drop Soup',
        category: 'lunch',
        servings: 10,
        ingredients: [
            { name: 'Chicken broth', quantity: 8, unit: 'cups', cost: 5.00 },
            { name: 'Eggs', quantity: 6, unit: 'eggs', cost: 2.00 },
            { name: 'Cornstarch', quantity: 2, unit: 'tbsp', cost: 0.50 },
            { name: 'Green onions', quantity: 1, unit: 'bunch', cost: 1.50 },
            { name: 'Soy sauce', quantity: 2, unit: 'tbsp', cost: 1.00 }
        ],
        instructions: '1. Bring broth to boil with soy sauce\n2. Mix cornstarch with 2 tbsp cold water\n3. Stir cornstarch mixture into broth\n4. Beat eggs and slowly drizzle into boiling broth\n5. Stir gently and top with green onions',
        prepTime: '15 mins'
    },
    {
        id: 'r149',
        name: 'Campfire Cornbread Chili Bake',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Canned chili', quantity: 3, unit: 'cans', cost: 6.00 },
            { name: 'Cornbread mix', quantity: 2, unit: 'boxes', cost: 4.00 },
            { name: 'Eggs', quantity: 2, unit: 'eggs', cost: 1.00 },
            { name: 'Milk', quantity: 0.5, unit: 'cup', cost: 0.50 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 }
        ],
        instructions: '1. Pour chili into Dutch oven and heat\n2. Sprinkle cheese on top of chili\n3. Mix cornbread batter and pour over chili\n4. Cover and bake with coals 25-30 minutes\n5. Cornbread should be golden on top',
        prepTime: '35 mins'
    },
    {
        id: 'r150',
        name: 'Campfire Chicken Thigh Skillet',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken thighs', quantity: 10, unit: 'thighs', cost: 10.00 },
            { name: 'Potatoes', quantity: 3, unit: 'lbs', cost: 3.00 },
            { name: 'Green beans', quantity: 2, unit: 'cans', cost: 2.00 },
            { name: 'Italian dressing', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Garlic powder', quantity: 2, unit: 'tbsp', cost: 1.00 }
        ],
        instructions: '1. Season chicken with garlic powder\n2. Brown chicken skin-down in cast iron skillet\n3. Cut potatoes into small cubes, add to skillet\n4. Pour Italian dressing over everything\n5. Cover and cook 30 minutes\n6. Add green beans last 10 minutes',
        prepTime: '45 mins'
    },
    {
        id: 'r151',
        name: 'Loaded Baked Potato Bar',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Large baking potatoes', quantity: 10, unit: 'potatoes', cost: 5.00 },
            { name: 'Butter', quantity: 0.5, unit: 'lb', cost: 3.00 },
            { name: 'Sour cream', quantity: 1, unit: 'container', cost: 2.50 },
            { name: 'Shredded cheese', quantity: 1, unit: 'lb', cost: 4.00 },
            { name: 'Bacon bits', quantity: 1, unit: 'bag', cost: 4.00 },
            { name: 'Green onions', quantity: 1, unit: 'bunch', cost: 1.50 },
            { name: 'Canned chili', quantity: 2, unit: 'cans', cost: 4.00 }
        ],
        instructions: '1. Wrap potatoes in foil\n2. Bake in coals 45-60 minutes until soft\n3. Heat chili in pot\n4. Slice potatoes open and fluff insides\n5. Set up toppings bar: butter, sour cream, cheese, bacon, onions, chili\n6. Let scouts load their own',
        prepTime: '65 mins'
    },
    {
        id: 'r152',
        name: 'Campfire Chicken Wings',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Chicken wings', quantity: 5, unit: 'lbs', cost: 15.00 },
            { name: 'Buffalo sauce', quantity: 1, unit: 'bottle', cost: 4.00 },
            { name: 'BBQ sauce', quantity: 1, unit: 'bottle', cost: 4.00 },
            { name: 'Ranch dressing', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Celery', quantity: 6, unit: 'stalks', cost: 2.00 }
        ],
        instructions: '1. Season wings with salt, pepper, garlic powder\n2. Grill over medium coals, turning every 5 minutes\n3. Cook 20-25 minutes until crispy and cooked through\n4. Toss half in buffalo sauce, half in BBQ\n5. Serve with ranch and celery sticks',
        prepTime: '35 mins'
    },
    {
        id: 'r153',
        name: 'Campfire Fish Sticks & Coleslaw',
        category: 'dinner',
        servings: 10,
        ingredients: [
            { name: 'Frozen fish sticks', quantity: 3, unit: 'boxes', cost: 12.00 },
            { name: 'Coleslaw mix', quantity: 2, unit: 'bags', cost: 4.00 },
            { name: 'Coleslaw dressing', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Tartar sauce', quantity: 1, unit: 'bottle', cost: 3.00 },
            { name: 'Lemon', quantity: 2, unit: 'lemons', cost: 1.00 }
        ],
        instructions: '1. Heat oil in Dutch oven\n2. Fry fish sticks until golden and hot inside\n3. Drain on paper towels\n4. Toss coleslaw with dressing\n5. Serve fish sticks with tartar sauce, lemon, and coleslaw',
        prepTime: '20 mins'
    },
    {
        id: 'r154',
        name: 'Camp Chocolate Chip Cookies',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Cookie dough (pre-made)', quantity: 2, unit: 'rolls', cost: 7.00 },
            { name: 'Parchment paper', quantity: 1, unit: 'roll', cost: 3.00 }
        ],
        instructions: '1. Slice cookie dough into rounds\n2. Line Dutch oven with parchment paper\n3. Arrange cookie rounds with space between\n4. Bake with coals above and below 12-15 minutes\n5. Cool slightly before removing',
        prepTime: '20 mins'
    },
    {
        id: 'r155',
        name: 'Campfire Stuffed Mushrooms',
        category: 'snack',
        servings: 10,
        ingredients: [
            { name: 'Large mushrooms', quantity: 20, unit: 'mushrooms', cost: 6.00 },
            { name: 'Cream cheese', quantity: 8, unit: 'oz', cost: 3.00 },
            { name: 'Garlic powder', quantity: 1, unit: 'tbsp', cost: 0.50 },
            { name: 'Breadcrumbs', quantity: 0.5, unit: 'cup', cost: 1.00 },
            { name: 'Parmesan cheese', quantity: 0.25, unit: 'cup', cost: 1.50 },
            { name: 'Aluminum foil', quantity: 1, unit: 'roll', cost: 5.00 }
        ],
        instructions: '1. Remove mushroom stems, chop stems finely\n2. Mix cream cheese, garlic, breadcrumbs, Parmesan, and stems\n3. Fill each mushroom cap with mixture\n4. Place on foil-lined grill grate\n5. Cook 10-15 minutes until mushrooms are tender and tops are golden',
        prepTime: '25 mins'
    }
];

// Assign difficulty levels to recipes
// Novice: Simple recipes requiring minimal cooking skills
// Proficient: Moderate cooking with basic techniques
// Expert: Complex recipes requiring advanced campfire/outdoor cooking
const DIFFICULTY_MAP = {
    // Original recipes (r1-r55)
    r4: 'novice', r8: 'novice', r9: 'novice', r12: 'novice', r13: 'novice',
    r16: 'novice', r34: 'novice', r35: 'novice', r36: 'novice', r38: 'novice',
    r40: 'novice', r41: 'novice', r48: 'novice', r50: 'novice', r51: 'novice',
    r6: 'expert', r7: 'expert', r21: 'expert', r22: 'expert', r26: 'expert',
    r28: 'expert', r31: 'expert', r32: 'expert', r33: 'expert', r39: 'expert',
    r43: 'expert', r44: 'expert', r47: 'expert', r54: 'expert',

    // New recipes (r56-r155)
    // Novice - simple, minimal cooking
    r56: 'novice', r58: 'novice', r59: 'novice', r64: 'novice', r67: 'novice',
    r68: 'novice', r69: 'novice', r70: 'novice', r72: 'novice', r73: 'novice',
    r75: 'novice', r77: 'novice', r80: 'novice', r81: 'novice', r114: 'novice',
    r116: 'novice', r118: 'novice', r121: 'novice', r125: 'novice', r126: 'novice',
    r127: 'novice', r129: 'novice', r130: 'novice', r135: 'novice', r147: 'novice',

    // Expert - complex outdoor cooking
    r60: 'expert', r62: 'expert', r63: 'expert', r65: 'expert', r66: 'expert',
    r83: 'expert', r84: 'expert', r85: 'expert', r86: 'expert', r88: 'expert',
    r93: 'expert', r94: 'expert', r95: 'expert', r97: 'expert', r98: 'expert',
    r99: 'expert', r100: 'expert', r102: 'expert', r104: 'expert', r110: 'expert',
    r112: 'expert', r124: 'expert', r134: 'expert', r138: 'expert', r139: 'expert',
    r140: 'expert', r144: 'expert', r146: 'expert', r149: 'expert', r155: 'expert'

    // Proficient (default) - everything else: r57, r61, r71, r74, r76, r78, r79,
    // r82, r87, r89, r90, r91, r92, r96, r101, r103, r105, r106, r107, r108,
    // r109, r111, r113, r115, r117, r119, r120, r122, r123, r128, r131, r132,
    // r133, r136, r137, r141, r142, r143, r145, r148, r150, r151, r152, r153, r154
};
DEFAULT_RECIPES.forEach(r => {
    r.difficulty = DIFFICULTY_MAP[r.id] || 'proficient';
});
