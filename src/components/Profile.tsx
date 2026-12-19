import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        priority
        className="h-40 w-40 rounded-full object-cover"
      />
      <h1 className="mt-8 text-3xl font-bold">{name}</h1>
      <p className="mt-4 text-xl text-stone-600 dark:text-stone-300">{bio}</p>
    </header>
  );
}
