export default function SOSForm() {
    return (
      <form className="space-y-4 bg-white p-4 rounded shadow">
        <input className="border p-2 w-full" placeholder="Name" />
        <textarea className="border p-2 w-full" placeholder="Message"></textarea>
        <select className="border p-2 w-full">
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button className="bg-green-500 text-white px-4 py-2 rounded">Submit</button>
      </form>
    );
  }
  