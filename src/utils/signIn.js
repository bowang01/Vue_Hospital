import request from "@/utils/request.js";
import { setActivePath, setToken } from "@/utils/storage.js";

export async function signIn(role, id, password) {
    const resource = role.toLowerCase();
    const prefix = resource.charAt(0);
    const params = new URLSearchParams();
    params.set(prefix + "Id", id);
    params.set(prefix + "Password", password);

    const { data } = await request.post(resource + "/login", params);
    if (data.status !== 200 || !data.data || !data.data.token) {
        throw new Error(data.msg || "Incorrect account ID or password");
    }

    const activePath = resource + "Layout";
    setToken(data.data.token);
    setActivePath(activePath);
    return "/" + activePath;
}
