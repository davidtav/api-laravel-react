// ... seus imports
import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar"; // Verifique se o caminho está correto
import { Button } from "../components/common/Button";
import BoxUser from "../components/layout/BoxUser";
import Loader from "../components/common/Loader";
import api from "../services/api";
import "./Home.css";


function Home() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1); // Importante para saber quando parar
  const [isLoading, setIsLoading] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers(1); // Carrega a primeira página ao iniciar
  }, []);

  const loadUsers = async (pageNumber) => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const response = await api.get("/users", {
        params: {
          page: pageNumber, // Laravel espera 'page' por padrão
        },
      });

      const { data, meta } = response.data;

      // Se for a página 1, substitui. Se for > 1, concatena (Carregar mais)
      setUsers(prevUsers => pageNumber === 1 ? data : [...prevUsers, ...data]);
      
      setTotalUsers(meta.total);
      setLastPage(meta.last_page);
      setCurrentPage(meta.current_page);
      
    } catch (error) {
      console.error("Erro ao carregar usuários", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMore = () => {
    const nextPage = currentPage + 1;
    if (nextPage <= lastPage) {
      loadUsers(nextPage);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="main_feed">
        <div className="feed_form">
          <h1>Listagem dos usuários</h1>
          <p>Listagem de todos usuários cadastrados na aplicação.</p>

          {users.length <= 0 && !isLoading ? (
            <p>Ops! Nenhum usuário cadastrado até o momento!</p>
          ) : (
            <>
              {/* Exibição do Total */}
              <span className="user-count">
                {totalUsers} {totalUsers === 1 ? "Usuário" : "Usuários"} cadastrados
              </span>

              {users.map((user) => (
                <BoxUser
                  key={user.id} // Sempre use o ID do banco como key
                  user={user}
                  setUsers={setUsers}
                  setTotalUsers={setTotalUsers}
                />
              ))}

              {isLoading && <Loader />}

              {/* Lógica do Botão Carregar Mais */}
              {!isLoading && currentPage < lastPage && (
                <Button onClick={loadMore}>Carregar mais</Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
export default Home;