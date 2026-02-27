interface DentistAvatarProps {
    name: string;
    imageUrl?: string;
}

const DentistAvatar = ({ name, imageUrl }: DentistAvatarProps) => {
    const initials = name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    if (imageUrl) {
        return (
            <img
                src={imageUrl}
                alt={name}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-border"
            />
        );
    }

    return (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-avatar-bg ring-2 ring-border">
            <span className="text-sm font-semibold text-primary">{initials}</span>
        </div>
    );
};

export default DentistAvatar;
