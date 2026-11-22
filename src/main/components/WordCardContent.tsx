import { UsualDictZH } from "../types/transResult";

/** 在搜索页内联展示词典卡片内容（词性释义 ），用于短语等不跳转详情页的场景。 */
function WordCardContent({ entries }: { entries: UsualDictZH[] }) {
    return (
        <div className="flex flex-col gap-2 mt-2">
            {entries.map((entry) => (
                <div key={entry.pos} className="flex flex-col gap-1">
                    <div className="flex flex-wrap gap-1">
                        {(entry.values[0] ?? "")
                            .split("；")
                            .filter(Boolean)
                            .map((val, index) => (
                                <span
                                    key={index}
                                    className="bg-gray-50 border border-gray-200 rounded text-[11px] text-gray-600 px-1.5 py-0.5"
                                >
                                    {val}
                                </span>
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default WordCardContent;
