import { KEY_SEPARATOR } from '../../Strings/_consts';

export default function createStorageKey(...params: string[])
{
    return params.join(KEY_SEPARATOR);
}
