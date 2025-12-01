import type { VariationSelectorProps } from "../../../types/dataTypes"
import { Checkbox, FormControlLabel } from "@mui/material"

export function VariatonsSelector({ allVariationNames, selectedNames, onToggle}: VariationSelectorProps) {
    return (
        <>
            {allVariationNames.map(name => (
                <FormControlLabel
                    key={name}
                    control={
                        <Checkbox
                            checked={selectedNames.includes(name)}
                            onChange={() => onToggle(name)}
                            slotProps={{ input: { 'aria-label': 'controlled' } }}
                            
                        />
                    }
                    label={name}
                />
            ))}
        </>
    )
}