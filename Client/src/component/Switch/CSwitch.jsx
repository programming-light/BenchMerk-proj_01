import { Switch } from '@/components/ui/switch';
import React from 'react';

const CSwitch = ({id, functionName, defaultCheck}) => {

    return (<div onClick={()=>functionName(!defaultCheck)}>
            <Switch
                id={id}
                checked={defaultCheck}
            />
        </div>
    );
};

export default CSwitch;