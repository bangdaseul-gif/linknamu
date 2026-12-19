import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="avatar">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={160}
          height={160}
          priority
          className="h-32 w-32 sm:h-36 sm:w-36 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-7 text-3xl font-bold tracking-tight">{name}</h1>
      <p className="mt-3 text-balance text-base leading-relaxed text-stone-600 dark:text-stone-300 sm:text-lg">{bio}</p>
    </header>
  );
}
