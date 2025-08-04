import { useParams } from 'react-router-dom';

function UserDetail() {
  const { id } = useParams();
  return <h2>Thông tin người dùng: {id}</h2>;
}

export default UserDetail;
