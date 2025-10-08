import { Outlet } from "react-router-dom";
import Header from "../../components/header";




const MainLayout = (props) => {
    const {user , onLogout}  = props;
    return (
        <div className="flex flex-col min-h-screen">
        <Header user={user} onLogout={onLogout} />
        <main className="flex-1 p-6 bg-gray-100">
            <Outlet />
        </main>
        </div>
    );
    }
export default MainLayout;
