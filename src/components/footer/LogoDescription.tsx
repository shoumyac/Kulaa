import Link from 'next/link';

function LogoDescription() {
  return (
    <div className="w-full md:w-1/3 lg:w-1/4 mb-6 ">
      <div className="flex items-center mb-4">
        <Link href="/home">
          <img className="h-10 mr-3 cursor-pointer" src="/kulaa-logo.png" alt="logo" />
        </Link>
        <span className="text-2xl font-bold text-gray-900">Kulaa</span>
      </div>
      <p className="text-gray-600">
        For the foodies that want to <br />
        discover & eat the best dishes <br />
        in the world.
      </p>
    </div>
  );
}
export default LogoDescription;
