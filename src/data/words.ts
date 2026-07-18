export interface Category {
  id: string;
  label: string;
  words: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'birds',
    label: 'Birds',
    words: [
      'Sparrow', 'Eagle', 'Robin', 'Owl', 'Falcon', 'Hummingbird', 'Flamingo', 'Penguin',
      'Swan', 'Peacock', 'Woodpecker', 'Kingfisher', 'Heron', 'Pelican', 'Crow', 'Parrot',
      'Toucan', 'Ostrich', 'Hawk', 'Dove', 'Magpie', 'Raven', 'Seagull', 'Albatross',
      'Cardinal', 'Blue Jay', 'Canary', 'Cockatoo', 'Macaw', 'Vulture', 'Stork', 'Ibis',
      'Puffin', 'Quail', 'Pheasant', 'Turkey', 'Chicken', 'Duck', 'Goose', 'Swallow',
    ],
  },
  {
    id: 'vegetables',
    label: 'Vegetables',
    words: [
      'Carrot', 'Broccoli', 'Spinach', 'Potato', 'Tomato', 'Cucumber', 'Pepper', 'Onion',
      'Garlic', 'Lettuce', 'Cabbage', 'Zucchini', 'Eggplant', 'Pumpkin', 'Radish', 'Celery',
      'Asparagus', 'Kale', 'Beetroot', 'Corn', 'Cauliflower', 'Leek', 'Turnip', 'Parsnip',
      'Artichoke', 'Okra', 'Squash', 'Peas', 'Green Bean', 'Chard', 'Fennel', 'Shallot',
      'Watercress', 'Sweet Potato', 'Bok Choy', 'Chive', 'Rhubarb', 'Yam',
    ],
  },
  {
    id: 'colours',
    label: 'Colours',
    words: [
      'Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Orange', 'Pink', 'Black',
      'White', 'Gray', 'Brown', 'Turquoise', 'Maroon', 'Violet', 'Indigo', 'Gold',
      'Silver', 'Beige', 'Crimson', 'Teal', 'Magenta', 'Cyan', 'Lavender', 'Coral',
      'Peach', 'Mint', 'Navy', 'Olive', 'Charcoal', 'Ivory', 'Amber', 'Rust',
      'Plum', 'Mustard', 'Salmon', 'Emerald', 'Sapphire', 'Bronze',
    ],
  },
  {
    id: 'car-brands',
    label: 'Car Brands',
    words: [
      'Toyota', 'Honda', 'Ford', 'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Nissan',
      'Hyundai', 'Kia', 'Mazda', 'Subaru', 'Tesla', 'Chevrolet', 'Porsche', 'Ferrari',
      'Lamborghini', 'Jeep', 'Volvo', 'Lexus', 'Peugeot', 'Renault', 'Fiat', 'Mitsubishi',
      'Suzuki', 'Land Rover', 'Jaguar', 'Bentley', 'Rolls-Royce', 'Maserati', 'Aston Martin', 'Bugatti',
      'Chrysler', 'Dodge', 'Buick',
    ],
  },
  {
    id: 'fruits',
    label: 'Fruits',
    words: [
      'Apple', 'Banana', 'Orange', 'Grape', 'Mango', 'Pineapple', 'Strawberry', 'Watermelon',
      'Peach', 'Pear', 'Cherry', 'Kiwi', 'Papaya', 'Blueberry', 'Raspberry', 'Lemon',
      'Lime', 'Coconut', 'Plum', 'Apricot', 'Fig', 'Guava', 'Pomegranate', 'Passionfruit',
      'Dragonfruit', 'Lychee', 'Cantaloupe', 'Honeydew', 'Blackberry', 'Cranberry', 'Nectarine', 'Tangerine',
      'Grapefruit', 'Persimmon', 'Starfruit', 'Mulberry', 'Date', 'Jackfruit',
    ],
  },
  {
    id: 'animals',
    label: 'Animals',
    words: [
      'Lion', 'Tiger', 'Elephant', 'Giraffe', 'Zebra', 'Kangaroo', 'Panda', 'Koala',
      'Wolf', 'Fox', 'Bear', 'Rabbit', 'Deer', 'Horse', 'Cow', 'Sheep',
      'Pig', 'Monkey', 'Cheetah', 'Hippopotamus', 'Rhinoceros', 'Gorilla', 'Chimpanzee', 'Leopard',
      'Jaguar', 'Otter', 'Beaver', 'Squirrel', 'Raccoon', 'Hedgehog', 'Bat', 'Camel',
      'Buffalo', 'Moose', 'Elk', 'Llama', 'Alpaca', 'Armadillo',
    ],
  },
  {
    id: 'countries',
    label: 'Countries',
    words: [
      'Japan', 'France', 'Brazil', 'Canada', 'Egypt', 'Australia', 'Germany', 'Italy',
      'India', 'Mexico', 'Spain', 'Greece', 'Thailand', 'Kenya', 'Norway', 'Argentina',
      'Portugal', 'Iceland', 'Vietnam', 'Morocco', 'China', 'Russia', 'South Korea', 'Indonesia',
      'Philippines', 'Turkey', 'Poland', 'Sweden', 'Denmark', 'Finland', 'Switzerland', 'Austria',
      'Netherlands', 'Belgium', 'Ireland', 'Scotland', 'Chile', 'Peru',
    ],
  },
  {
    id: 'sports',
    label: 'Sports',
    words: [
      'Soccer', 'Basketball', 'Tennis', 'Golf', 'Swimming', 'Boxing', 'Cricket', 'Rugby',
      'Volleyball', 'Baseball', 'Hockey', 'Cycling', 'Skiing', 'Surfing', 'Badminton', 'Bowling',
      'Archery', 'Wrestling', 'Skateboarding', 'Gymnastics', 'Table Tennis', 'Rowing', 'Sailing', 'Fencing',
      'Judo', 'Karate', 'Taekwondo', 'Snowboarding', 'Climbing', 'Triathlon', 'Marathon', 'Diving',
      'Water Polo', 'Curling', 'Lacrosse',
    ],
  },
  {
    id: 'instruments',
    label: 'Musical Instruments',
    words: [
      'Guitar', 'Piano', 'Violin', 'Drums', 'Flute', 'Trumpet', 'Saxophone', 'Cello',
      'Clarinet', 'Harp', 'Trombone', 'Banjo', 'Accordion', 'Ukulele', 'Bagpipes', 'Xylophone',
      'Tambourine', 'Harmonica', 'Oboe', 'Bassoon', 'Double Bass', 'French Horn', 'Piccolo', 'Mandolin',
      'Sitar', 'Marimba', 'Triangle', 'Cymbals', 'Pan Flute', 'Didgeridoo', 'Organ', 'Synthesizer',
      'Castanets',
    ],
  },
  {
    id: 'occupations',
    label: 'Occupations',
    words: [
      'Doctor', 'Teacher', 'Engineer', 'Chef', 'Pilot', 'Lawyer', 'Artist', 'Farmer',
      'Nurse', 'Firefighter', 'Plumber', 'Electrician', 'Photographer', 'Architect', 'Dentist', 'Scientist',
      'Journalist', 'Musician', 'Carpenter', 'Veterinarian', 'Accountant', 'Baker', 'Barber', 'Butcher',
      'Librarian', 'Mechanic', 'Optician', 'Pharmacist', 'Surgeon', 'Tailor', 'Translator', 'Waiter',
      'Actor', 'Dancer', 'Coach',
    ],
  },
  {
    id: 'household',
    label: 'Household Items',
    words: [
      'Sofa', 'Lamp', 'Mirror', 'Blanket', 'Pillow', 'Clock', 'Vase', 'Curtain',
      'Rug', 'Bookshelf', 'Candle', 'Broom', 'Kettle', 'Toaster', 'Blender', 'Umbrella',
      'Ladder', 'Thermometer', 'Calendar', 'Basket', 'Fridge', 'Microwave', 'Dishwasher', 'Washing Machine',
      'Vacuum Cleaner', 'Ironing Board', 'Wardrobe', 'Drawer', 'Cushion', 'Doormat', 'Fan', 'Heater',
      'Mop', 'Bucket', 'Scale',
    ],
  },
  {
    id: 'weather',
    label: 'Weather',
    words: [
      'Sunny', 'Rainy', 'Cloudy', 'Windy', 'Stormy', 'Snowy', 'Foggy', 'Humid',
      'Frosty', 'Breezy', 'Thunder', 'Lightning', 'Drizzle', 'Hail', 'Rainbow', 'Tornado',
      'Hurricane', 'Blizzard', 'Overcast', 'Monsoon', 'Heatwave', 'Cold Front', 'Sleet', 'Mist',
      'Dew', 'Sunshine', 'Gale', 'Cyclone', 'Drought', 'Flood', 'Frost', 'Haze',
      'Squall',
    ],
  },
  {
    id: 'games',
    label: 'Board & Card Games',
    words: [
      'Chess', 'Checkers', 'Monopoly', 'Scrabble', 'Poker', 'Bridge', 'Backgammon', 'Dominoes',
      'Uno', 'Yahtzee', 'Risk', 'Clue', 'Battleship', 'Sudoku', 'Solitaire', 'Rummy',
      'Blackjack', 'Charades', 'Trivia', 'Jenga', 'Pictionary', 'Twister', 'Boggle', 'Connect Four',
      'Tic-Tac-Toe', 'Cluedo', 'Catan', 'Othello', 'Mahjong', 'Crazy Eights', 'Go Fish', 'Cribbage',
      'Hearts',
    ],
  },
  {
    id: 'school-subjects',
    label: 'School Subjects',
    words: [
      'Mathematics', 'Science', 'History', 'Geography', 'Biology', 'Chemistry', 'Physics', 'Literature',
      'Art', 'Music', 'Economics', 'Philosophy', 'Psychology', 'Astronomy', 'Geology', 'Anatomy',
      'Statistics', 'Drama', 'Coding', 'Languages', 'Civics', 'Sociology', 'Politics', 'Botany',
      'Zoology', 'Ecology', 'Grammar', 'Handwriting', 'Physical Education', 'Woodworking', 'Cooking', 'Robotics',
      'Engineering',
    ],
  },
];

export const ALL_WORDS: string[] = CATEGORIES.flatMap((category) => category.words);

export const CATEGORIES_WITH_ANY: Category[] = [
  { id: 'any', label: 'Any', words: ALL_WORDS },
  ...CATEGORIES,
];
