interface User {
   id: number;
   name: string;
   username: string;
   email: string;
}

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
   const { id } = await params;
   const user: User = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json());

   return (
      <div className="flex justify-center items-center flex-col bg-gray-300 text-blue-950 p-6">
         <h1>{user.name}</h1>
         <p>ID: {user.id}</p>
         <p>Username: {user.username}</p>
         <p>Email: {user.email}</p>
      </div>
   );
}







// import UserDetails from '@/components/UserDetails/UserDefailts';

// interface PageProps {
//    params: Promise<{ id: string }>;
// }

// const UserPage = async ({ params }: PageProps) => {
//    const { id } = await params;
//    return <UserDetails userId={id} />;
// };

// export default UserPage;