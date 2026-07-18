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
      'Toucan', 'Ostrich', 'Hawk', 'Dove',
    ],
  },
  {
    id: 'vegetables',
    label: 'Vegetables',
    words: [
      'Carrot', 'Broccoli', 'Spinach', 'Potato', 'Tomato', 'Cucumber', 'Pepper', 'Onion',
      'Garlic', 'Lettuce', 'Cabbage', 'Zucchini', 'Eggplant', 'Pumpkin', 'Radish', 'Celery',
      'Asparagus', 'Kale', 'Beetroot', 'Corn',
    ],
  },
  {
    id: 'colours',
    label: 'Colours',
    words: [
      'Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Orange', 'Pink', 'Black',
      'White', 'Gray', 'Brown', 'Turquoise', 'Maroon', 'Violet', 'Indigo', 'Gold',
      'Silver', 'Beige', 'Crimson', 'Teal',
    ],
  },
  {
    id: 'car-brands',
    label: 'Car Brands',
    words: [
      'Toyota', 'Honda', 'Ford', 'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Nissan',
      'Hyundai', 'Kia', 'Mazda', 'Subaru', 'Tesla', 'Chevrolet', 'Porsche', 'Ferrari',
      'Lamborghini', 'Jeep', 'Volvo', 'Lexus',
    ],
  },
  {
    id: 'fruits',
    label: 'Fruits',
    words: [
      'Apple', 'Banana', 'Orange', 'Grape', 'Mango', 'Pineapple', 'Strawberry', 'Watermelon',
      'Peach', 'Pear', 'Cherry', 'Kiwi', 'Papaya', 'Blueberry', 'Raspberry', 'Lemon',
      'Lime', 'Coconut', 'Plum', 'Apricot',
    ],
  },
  {
    id: 'animals',
    label: 'Animals',
    words: [
      'Lion', 'Tiger', 'Elephant', 'Giraffe', 'Zebra', 'Kangaroo', 'Panda', 'Koala',
      'Wolf', 'Fox', 'Bear', 'Rabbit', 'Deer', 'Horse', 'Cow', 'Sheep',
      'Pig', 'Monkey', 'Cheetah', 'Hippopotamus',
    ],
  },
  {
    id: 'countries',
    label: 'Countries',
    words: [
      'Japan', 'France', 'Brazil', 'Canada', 'Egypt', 'Australia', 'Germany', 'Italy',
      'India', 'Mexico', 'Spain', 'Greece', 'Thailand', 'Kenya', 'Norway', 'Argentina',
      'Portugal', 'Iceland', 'Vietnam', 'Morocco',
    ],
  },
  {
    id: 'sports',
    label: 'Sports',
    words: [
      'Soccer', 'Basketball', 'Tennis', 'Golf', 'Swimming', 'Boxing', 'Cricket', 'Rugby',
      'Volleyball', 'Baseball', 'Hockey', 'Cycling', 'Skiing', 'Surfing', 'Badminton', 'Bowling',
      'Archery', 'Wrestling', 'Skateboarding', 'Gymnastics',
    ],
  },
  {
    id: 'instruments',
    label: 'Musical Instruments',
    words: [
      'Guitar', 'Piano', 'Violin', 'Drums', 'Flute', 'Trumpet', 'Saxophone', 'Cello',
      'Clarinet', 'Harp', 'Trombone', 'Banjo', 'Accordion', 'Ukulele', 'Bagpipes', 'Xylophone',
      'Tambourine', 'Harmonica', 'Oboe', 'Bassoon',
    ],
  },
  {
    id: 'occupations',
    label: 'Occupations',
    words: [
      'Doctor', 'Teacher', 'Engineer', 'Chef', 'Pilot', 'Lawyer', 'Artist', 'Farmer',
      'Nurse', 'Firefighter', 'Plumber', 'Electrician', 'Photographer', 'Architect', 'Dentist', 'Scientist',
      'Journalist', 'Musician', 'Carpenter', 'Veterinarian',
    ],
  },
  {
    id: 'household',
    label: 'Household Items',
    words: [
      'Sofa', 'Lamp', 'Mirror', 'Blanket', 'Pillow', 'Clock', 'Vase', 'Curtain',
      'Rug', 'Bookshelf', 'Candle', 'Broom', 'Kettle', 'Toaster', 'Blender', 'Umbrella',
      'Ladder', 'Thermometer', 'Calendar', 'Basket',
    ],
  },
  {
    id: 'weather',
    label: 'Weather',
    words: [
      'Sunny', 'Rainy', 'Cloudy', 'Windy', 'Stormy', 'Snowy', 'Foggy', 'Humid',
      'Frosty', 'Breezy', 'Thunder', 'Lightning', 'Drizzle', 'Hail', 'Rainbow', 'Tornado',
      'Hurricane', 'Blizzard', 'Overcast', 'Monsoon',
    ],
  },
  {
    id: 'games',
    label: 'Board & Card Games',
    words: [
      'Chess', 'Checkers', 'Monopoly', 'Scrabble', 'Poker', 'Bridge', 'Backgammon', 'Dominoes',
      'Uno', 'Yahtzee', 'Risk', 'Clue', 'Battleship', 'Sudoku', 'Solitaire', 'Rummy',
      'Blackjack', 'Charades', 'Trivia', 'Jenga',
    ],
  },
  {
    id: 'school-subjects',
    label: 'School Subjects',
    words: [
      'Mathematics', 'Science', 'History', 'Geography', 'Biology', 'Chemistry', 'Physics', 'Literature',
      'Art', 'Music', 'Economics', 'Philosophy', 'Psychology', 'Astronomy', 'Geology', 'Anatomy',
      'Statistics', 'Drama', 'Coding', 'Languages',
    ],
  },
];
