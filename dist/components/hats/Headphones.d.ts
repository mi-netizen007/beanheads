import React from 'react';
import { ClothingProps } from '../clothing/types';
import { HatProps } from './types';
export declare const hairline: (hairTop?: number | undefined) => string;
export declare const Front: ({ color, hairTop }: ClothingProps & HatProps) => React.JSX.Element;
export declare const Back: () => React.JSX.Element;
