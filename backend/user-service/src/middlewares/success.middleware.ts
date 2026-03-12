function successResponse(req: any, res: any, next: any) {
    let respBody: any = {
        success: true,
        message: null,
        data: null,
    }
    res.success = function (data: any, message: string = 'Success') {
        respBody.message = message
        respBody.data = data

        // console.info(
        //     `[INFO] ${req.method} ${req.originalUrl}`,
        //     'Request:', JSON.stringify(req.body),
        //     'Response:', JSON.stringify(respBody),
        //     'Status:', 200,
        // );

        res.status(200).json(respBody);
    };

    next();
}

export default successResponse;