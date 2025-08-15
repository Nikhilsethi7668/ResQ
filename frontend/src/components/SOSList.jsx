export default function SOSList() {
    const sosData = [
      { id: 1, name: "Ishan Anand", urgency: "High", message: "Stuck in building" },
      { id: 2, name: "Nischal", urgency: "Medium", message: "Flooded street" }
    ];
  
    return (
      <div className="flex justify-center mt-[2%]">
        <table className="w-[70%] border text-center">
          <thead>
            <tr className="bg-pink-700">
              <th className="py-2">Name</th>
              <th className="py-2">Urgency</th>
              <th className="py-2">Message</th>
            </tr>
          </thead>
          <tbody>
            {sosData.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="py-2">{item.name}</td>
                <td className="py-2">{item.urgency}</td>
                <td className="py-2">{item.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  