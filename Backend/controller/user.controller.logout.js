const logout = async (req, res) => {
    try {
        res.clearCookie('jwt');
        res.status(200).json({message: "User Logout successfully"});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server Error"});
    }
}

export default logout;