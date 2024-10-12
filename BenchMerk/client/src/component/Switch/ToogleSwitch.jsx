// ToggleSwitch.js
import { Switch } from '@/components/ui/switch';
import React from 'react';

import { Controller } from 'react-hook-form';

const ToggleSwitch = ({ control, name, labelBefore, labelAfter, onChangeCustom, dispatch }) => {
    return (
        <div className="flex items-center gap-2">
            <Controller
                name={name}
                control={control}
                render={({ field: { onChange, value } }) => (
                    <>
                        {labelBefore && <label className="text-primary">{labelBefore}</label>}
                        <Switch
                            checked={value}
                            onCheckedChange={(checked) => {
                                onChange(checked);
                                if (onChangeCustom) {
                                    if(dispatch){
                                        dispatch(onChangeCustom(checked))
                                    }else{
    
                                        onChangeCustom(checked);
                                    }
                                }
                            }}
                            className="w-10 h-5"
                        />
                        {labelAfter && <label className="text-primary">{labelAfter}</label>}
                    </>
                )}
            />
        </div>
    );
};

export default ToggleSwitch;
