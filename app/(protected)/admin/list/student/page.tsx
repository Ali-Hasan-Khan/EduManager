import React, { Suspense } from "react";
import TbodyStudent from "@/components/TbStudent/body";
import { Tbheadstudent } from "@/components/TbStudent/head";
import { PageProps } from "@/types/pagination";

export const dynamic = "force-dynamic";

const UserList = async (props: PageProps) => {
  return (
    <div>
      <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 pt-6 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <Tbheadstudent />
            <Suspense fallback={<TbodyFallback />}>
              <TbodyStudent {...props} />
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
            <span className="text-sm">Loading students...</span>
          </div>
        </td>
      </tr>
    </tbody>
  );
};

export default UserList;
