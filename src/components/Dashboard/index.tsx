import './Dashboard.css';

type DashboardProps = {
    username: string | null
};

export const Dashboard = ({ username }: DashboardProps) => {

    console.log(username);

    return (
        <div>
            {username ? (
                <h1>Welcome, {username}!</h1>
            ) : (
                <h2 className="not-logged">Please log in to access your dashboard.</h2>
            )}
        </div>
    );
};