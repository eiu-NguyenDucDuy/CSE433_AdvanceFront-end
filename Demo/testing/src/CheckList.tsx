import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";

type Props<Data> = {
  data: Data[];
  id: keyof Data;
  primary: keyof Data;
  secondary?: keyof Data;
  renderItem?: (item: Data) => ReactNode;
} & ComponentPropsWithoutRef<"ul">;

type IdValue = string | number;

export function isChecked(checkedIds: IdValue[], checkedId: IdValue) {
  return checkedIds.includes(checkedId);
}

export function CheckList<Data>({
  data,
  id,
  primary,
  secondary,
  renderItem,
  ...ulProps
}: Props<Data>) {
  const [checkedIds, setCheckIds] = useState<IdValue[]>([]);

  return (
    <ul className="bg-gray-300 rounded p-10" {...ulProps}>
      {data.map((item) => {
        if (renderItem) {
          return renderItem(item);
        }

        const idValue = item[id] as unknown;
        if (typeof idValue !== "string" && typeof idValue !== "number") {
          return null;
        }

        const primaryText = item[primary] as unknown;
        if (typeof primaryText !== "string") {
          return null;
        }

        // let secondaryText;
        // if (secondary) {
        //   secondaryText = item[secondary];
        //   if (typeof secondaryText !== "string") {
        //     return null;
        //   }
        // }

        const handleCheckChange = (checkedId: IdValue) => () => {
          const isChecked = checkedIds.includes(checkedId);
          // let newCheckedIds = [];
          // if (isChecked) {
          //   newCheckedIds = checkedIds.filter((item) => item !== checkedId);
          // } else {
          //   newCheckedIds = checkedIds.concat(checkedId);
          // }
          const newCheckedIds = isChecked
            ? checkedIds.filter((item) => item !== checkedId)
            : checkedIds.concat(checkedId);
          setCheckIds(newCheckedIds);
        };

        return (
          <li
            key={idValue}
            className="bg-white p-6 shadow rounded mb-4 last:mb-0"
          >
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={checkedIds.includes(idValue)}
                //onChange={()=>handleCheckChange(idValue)}
                onChange={handleCheckChange(idValue)}
              />
              <div className="ml-2">
                <div className="text-xl text-gray-800 pb-l">{primaryText}</div>
                {typeof secondaryText === "string" && (
                  <div className="text-sm text-gray-500">{secondaryText}</div>
                )}
              </div>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
