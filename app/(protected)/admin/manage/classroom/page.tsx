import React, { Suspense } from "react";
import { TbheadClassroom } from "@/components/TbClassroom/head";
import TbodyClassroom from "@/components/TbClassroom/body";
import Ad from "@/components/TbClassroom/btn/ad";
import { PageProps } from "@/types/pagination";

export const dynamic = "force-dynamic";

const ClassroomList = async (props: PageProps) => {
  return (
    <div>
      <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 pt-6 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
        <div className="max-w-full overflow-x-auto">
          <Ad />
          <table className="w-full table-auto">
            <TbheadClassroom />
            <Suspense fallback={<TbodyFallback />}>
              <TbodyClassroom {...props} />
            </Suspense>
          </table>
        </div>
      </div>
    </div>
  );
};

const TbodyFallback = () => {
  return (
    <tbody>
      <tr>
        <td colSpan={5} className="px-6 py-20 text-center">
          <div className="flex justify-center items-center gap-2 text-gray-400">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
            <span className="text-sm">Loading classrooms...</span>
          </div>
        </td>
      </tr>
    </tbody>
  );
};

export default ClassroomList;
