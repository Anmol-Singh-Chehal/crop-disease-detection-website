import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Mail, ScanSearch } from "lucide-react";

export default function HistoryHeader({
    avatar,
    firstName,
    lastName,
    email,
    totalScans,
}) {
    return (
        <section className="mt-18 md:mt-20 rounded-2xl border border-primary/15 bg-background p-6 shadow-lg">

            <div className="flex sm:flex-col md:flex-row items-center justify-between gap-6">


                <div className="flex items-center gap-5">

                    <Avatar className="sm:size-15 md:size-24 border-4 border-primary">
                        <AvatarImage src={avatar} />
                    </Avatar>

                    <div>

                        <h1 className="sm:text-lg md:text-2xl font-bold text-primary">
                            {firstName} {lastName}
                        </h1>

                        <div className="sm:text-md md:text-lg mt-2 flex items-center gap-2 text-muted justify-center">
                            <Mail className="sm:size-4 md:size-6" />
                            <p>{email}</p>
                        </div>

                    </div>

                </div>


                <div className="rounded-xl bg-primary/10 sm:px-2 sm:py-2 md:px-8 md:py-5 text-center">

                    <div className="flex items-center justify-center gap-2 text-primary">

                        <ScanSearch className="sm:size-4 md:size-6"/>

                        <p className="font-semibold sm:text-md md:text-xl">
                            Total Scans
                        </p>

                    </div>

                    <h2 className="mt-2 sm:text-md md:text-4xl font-bold text-primary">
                        {totalScans}
                    </h2>

                </div>

            </div>

        </section>
    );
}