type Habit = {
  _id: string;
  title: string;
  description: string;
  createdAt: string;
  days: number;
  lastDone: Date;
  lastUpdate: Date;
}

type HabitsProps = {
  habits: Habit[];
}

export default function Habits({habits}: HabitsProps) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-50">
      <h1 className="text-2xl font-bold mb-4 text-blue">Habits</h1>
      <ul className="space-y-4">
        {habits.map((habit: Habit) => (
          <li className="flex items-center justify-between" key={habit._id}>
            <span className="text-blue">{habit.title}</span>
            <progress className="w-24" value="50" max="100"></progress>
            <button className="bg-black-500 hover:bg-black-700 text-black font-bold py-2 px-4 rounded">Hecho</button>
          </li>
        ))}
      </ul>
    </div>
  );
}