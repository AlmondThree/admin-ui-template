import { Roles } from "@/models/Roles";
import dataJson from "@/manifest/json/authorizationAttr.json"

export type NavData = {
    name: string;
    path?: string;
    subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

const navItems: NavData[] = [
    {
        name: "Dashboard",
        path: "/"
    },

    {
        name: "Logs",
        path: "/logs"
    },
    {
        name: "Roles",
        subItems: [
            { name: "List Roles", path: "/roles", pro: false },
            { name: "Assign Roles", path: "/assign/roles", pro: false },
        ],
        path: "/roles",
    },
    {
        name: "Scope",
        subItems: [
            { name: "List Scope", path: "/scope", pro: false },
            { name: "Assign Scope", path: "/assign/scope", pro: false },
        ],
        path: "/scope",
    },
    {
        name: "Services",
        path: "/services",
    },
    {
        name: "Pricing Methods",
        path: "/pricing-methods"
    }
];

const othersItems: NavData[] = [
    {
        name: "About",
        path: "/about",
    },
];

export const getNavigationItems = (rolesParam: String[]) => {
    let navItemsFinal: NavData[] = [];
    let othersItemsFinal: NavData[] = [];

    const rolesClass = new Roles(dataJson.mapAuthorizedRole);

    navItems.forEach((item) => {
        const authorizedRoles = rolesClass.getAuthorizedRoleByPath(item.path!);
        if (authorizedRoles !== undefined) {
            if (rolesParam?.some(authorizedRole => rolesParam.includes(authorizedRole))) {
                let final : NavData= {
                    name: item.name,
                    path: item.path
                }

                let subItemsFinal : { name: string; path: string; pro?: boolean; new?: boolean }[] = [];

                item.subItems?.forEach((subItem) => {
                    const authorizedRolesSub = rolesClass.getAuthorizedRoleByPath(subItem.path!);
                    if(rolesParam?.includes(authorizedRolesSub![0])) {
                        subItemsFinal.push(subItem);
                    }
                })

                if (subItemsFinal.length > 0) {
                    final.subItems = subItemsFinal;
                }

                navItemsFinal.push(final);
            }
        }
    });

    othersItems.forEach((item) => {
        const authorizedRoles = rolesClass.getAuthorizedRoleByPath(item.path!);
        if (authorizedRoles !== undefined) {
            if (rolesParam?.includes(authorizedRoles![0])) {
                othersItemsFinal.push(item);
            }
        }
    });

    return {
        navItemsFinal,
        othersItemsFinal
    }
}