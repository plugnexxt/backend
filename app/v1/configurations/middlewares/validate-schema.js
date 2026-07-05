export const validarSchema = (schema) => {
    return (req, res, next) => {

        const { error } = schema.validate(req.body, {
            abortEarly: false
        });

        if (error) {
            return res.status(400).json({
                errores: error.details.map(e => e.message)
            });
        }

        next();
    };
};