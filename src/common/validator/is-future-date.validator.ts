import {
    registerDecorator,
    ValidationArguments,
    ValidationOptions,
} from 'class-validator';

export function IsFutureDate(validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: 'isFutureDate',
            target: object.constructor,
            propertyName,
            options: validationOptions,
            validator: {
                validate(value: any) {
                    if (!value) return true;
                    const date = new Date(value);
                    const now = new Date();
                    return date.getTime() >= now.getTime();
                },
                defaultMessage(args: ValidationArguments) {
                    return `${args.property} cannot be a past date`;
                },
            },
        });
    };
}
