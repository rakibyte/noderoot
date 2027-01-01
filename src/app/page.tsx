
import db from "@/lib/db";

const page = async () => {
    const users = await db.orm.public.User.all();
    return (
        <div className="min-h-screen min-w-screen flex items-center justify-center">
            {JSON.stringify(users)}
        </div>
    );
};

export default page;