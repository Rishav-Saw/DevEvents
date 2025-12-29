import Link from "next/link";
import Image from 'next/image';

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
    href?: string;
}

// const EventCard = ({ title, image, slug, location, date, time }: Props) => {
const EventCard = ({ title, image, slug, location, date, time, href }: Props) => {
    return (
        // <Link href={`/events/${slug}`} id="event-card"></Link>
        <Link href={href ?? `/events/${slug}`} id="event-card">
            <Image src={image} alt={title} width={410} height={300} className="poster" />
            <div className=" flex flex-row gap-2">
                <Image src='/icons/pin.svg' alt='location icon' width={14} height={14} />
                <p>{location}</p>
            </div>
            <p className="title">{title}</p>

            <div className="datetime">
                <div>
                    <Image src="/icons/calendar.svg" alt="calendar icon" width={14} height={14} />
                    <p>{date}</p>
                </div>
                <div>
                    <Image src="/icons/clock.svg" alt="clock icon" width={14} height={14} />
                    <p>{time}</p>
                </div>
            </div>
        </Link>
  )
}

export default EventCard