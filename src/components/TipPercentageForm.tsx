import type {Dispatch, SetStateAction} from "react";
const tipOptions = [
    {
        id: 'tip-10',
        value: .10,
        label: '10%'
    },
    {
        id: 'tip-20',
        value: .20,
        label: '20%'
    },
    {
        id: 'tip-50',
        value: .50,
        label: '50%'
    },
]

type TipPercentageFormProps = {
    setTip: Dispatch<SetStateAction<number>>
}

export default function TipPercentageForm({setTip}: TipPercentageFormProps) {
    return (
        <div>
            <h3 className="font-black text-2xl">Propinas: </h3>

            <form action="">
                {tipOptions.map(tip => (
                    <div className="flex gap-2" key={tip.id}>
                        <label htmlFor={tip.id}>{tip.label}</label>
                        <input type="radio" name="tip" value={tip.value} id={tip.id} onChange={(e)=>setTip(+e.target.value)}/>
                    </div>
                ))}
            </form>
        </div>
    )
}
