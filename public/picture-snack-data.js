// A shared picture vocabulary. IDs are stable so phones and TVs agree.
export const SNACKS = [
  { id: 'cookie', icon: '🍪', name: 'Cookie' },
  { id: 'watermelon', icon: '🍉', name: 'Watermelon' },
  { id: 'cheese', icon: '🧀', name: 'Cheese' },
  { id: 'strawberry', icon: '🍓', name: 'Strawberry' },
  { id: 'pretzel', icon: '🥨', name: 'Pretzel' },
  { id: 'carrot', icon: '🥕', name: 'Carrot' },
  { id: 'banana', icon: '🍌', name: 'Banana' },
  { id: 'croissant', icon: '🥐', name: 'Croissant' },
  { id: 'pizza', icon: '🍕', name: 'Pizza' },
  { id: 'apple', icon: '🍎', name: 'Apple' },
  { id: 'cherries', icon: '🍒', name: 'Cherries' },
  { id: 'broccoli', icon: '🥦', name: 'Broccoli' },
  { id: 'cupcake', icon: '🧁', name: 'Cupcake' },
  { id: 'pear', icon: '🍐', name: 'Pear' },
  { id: 'grapes', icon: '🍇', name: 'Grapes' },
  { id: 'bread', icon: '🍞', name: 'Bread' },
];

export const SNACK_BY_ID = Object.fromEntries(SNACKS.map((food) => [food.id, food]));
