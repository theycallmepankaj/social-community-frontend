import { useEffect, useState } from "react";
import API from "../services/api";


import IdeaCard from "./IdeaCard";
import IdeaForm from "./IdeaForm";

function Home() {
  const [ideas, setIdeas] = useState([]);

  const fetchIdeas = async () => {
    try {
      const res = await API.get("/ideas");
      setIdeas(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  return (
    <div className="container my-4">
      <IdeaForm onSuccess={fetchIdeas} />
      <h3 className="mt-4">Latest Ideas</h3>
      {ideas.map((idea) => (
        <IdeaCard key={idea._id} idea={idea} refreshIdeas={fetchIdeas}  />
      ))}
    </div>
  );
}

export default Home;
