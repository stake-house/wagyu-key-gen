interface LoaderParams {
  message: string;
}

/**
 * Simple loading spinner component with dynamic message
 * @param message message to display to the user
 */
const Loader = ({ message }: LoaderParams) => (
  <div className="flex flex-col gap-8 items-center">
    <div className="px-12">{message}</div>

    <div className="border-4 border-solid border-gray1 border-t-mediumBlue rounded-full w-[50px] h-[50px] animate-LoaderSpin" />
  </div>
);

export default Loader;
