import { getDashboardSnapshot } from "../services/dashboard.service.js";
export async function getDashboardController(_request, response) {
    const data = await getDashboardSnapshot();
    response.status(200).json(data);
}
