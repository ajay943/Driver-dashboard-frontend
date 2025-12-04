import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Calendar as CalendarIcon, MapPin, Truck, User, Clock, Loader2, Trash2, Plus, ChevronDown, GripVertical } from 'lucide-react';
import { driversData } from '../data/mockData';
import { trucksData, routesData } from '../data/scheduleData';

// Draggable Item Component
const DraggableItem = ({ id, type, data }) => {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: id,
        data: { type, ...data },
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className="p-3 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 mb-2 cursor-grab active:cursor-grabbing hover:border-primary transition-colors shadow-sm"
        >
            <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${type === 'driver' ? 'bg-blue-600' : 'bg-emerald-600'
                    }`}>
                    {type === 'driver' ? <User size={14} /> : <Truck size={14} />}
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-slate-200">{data.name}</p>
                    <p className="text-xs text-gray-500 dark:text-slate-500">{type === 'driver' ? data.driverId : data.plate}</p>
                </div>
            </div>
        </div>
    );
};

// Droppable Zone Component
const DroppableZone = ({ id, title, icon: Icon, items, type, onDrop }) => {
    const { setNodeRef, isOver } = useDroppable({
        id: id,
        data: { type },
    });

    return (
        <div
            ref={setNodeRef}
            className={`flex-1 p-4 rounded-xl border-2 border-dashed transition-colors ${isOver ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/20'
                }`}
        >
            <div className="flex items-center gap-2 mb-3 text-gray-500 dark:text-slate-400">
                <Icon size={16} />
                <span className="text-xs font-medium uppercase tracking-wider">{title}</span>
            </div>

            {items.length === 0 ? (
                <div className="h-24 flex items-center justify-center text-gray-400 dark:text-slate-600 text-sm italic">
                    Drop {type} here
                </div>
            ) : (
                items.map((item) => (
                    <div key={item.id} className="p-3 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 mb-2 flex items-center gap-3 shadow-sm">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${type === 'driver' ? 'bg-blue-600' : 'bg-emerald-600'
                            }`}>
                            {type === 'driver' ? <User size={14} /> : <Truck size={14} />}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-slate-200">{item.name}</p>
                            <p className="text-xs text-gray-500 dark:text-slate-500">{type === 'driver' ? item.driverId : item.plate}</p>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

// Draggable Route Box Component
const DraggableRouteBox = ({
    route,
    assignments,
    locations,
    onFromLocationChange,
    onToLocationChange,
    onViewRoute,
    onFromDateChange,
    onToDateChange,
    onDeleteRoute,
    onSaveRoute,
    loading,
    DroppableZone
}) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: `route-${route.id}` });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const currentAssignment = assignments[route.id] || {};

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 shadow-md dark:shadow-lg transition-colors duration-200 relative mb-4"
        >
            {/* Drag Handle */}
            <div
                {...attributes}
                {...listeners}
                className="absolute top-4 left-4 p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-grab active:cursor-grabbing z-10"
                title="Drag to reorder"
            >
                <GripVertical size={18} />
            </div>
            
            <div className="flex items-start justify-between mb-6 pr-8 pl-8">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
                        <MapPin size={18} className="text-primary" />
                        {route.name ||
                            (route.originAddress && route.destinationAddress
                                ? `${route.originAddress} → ${route.destinationAddress}`
                                : `Route #${route.id}`)}
                    </h3>
                    
                    {/* Location Dropdowns */}
                    <div className="flex items-center gap-3 mb-3">
                        <div className="flex-1">
                            <label className="block text-xs font-medium text-gray-600 dark:text-slate-400 mb-1">From</label>
                            <div className="relative">
                                <select
                                    value={route.originAddress || 'Select Origin'}
                                    onChange={(e) => onFromLocationChange(route.id, e.target.value)}
                                    className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none pr-8 text-sm"
                                >
                                    <option value="Select Origin">Select Origin</option>
                                    {locations.map(location => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400 pointer-events-none" size={18} />
                            </div>
                        </div>
                        <div className="flex-1">
                            <label className="block text-xs font-medium text-gray-600 dark:text-slate-400 mb-1">To</label>
                            <div className="relative">
                                <select
                                    value={route.destinationAddress || 'Select Destination'}
                                    onChange={(e) => onToLocationChange(route.id, e.target.value)}
                                    className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none pr-8 text-sm"
                                >
                                    <option value="Select Destination">Select Destination</option>
                                    {locations.map(location => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-400 pointer-events-none" size={18} />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-slate-400">
                        {route.time && route.time !== 'N/A' && (
                            <span className="flex items-center gap-1"><Clock size={14} /> {route.time}</span>
                        )}
                        {route.distance && route.distance !== 'N/A' && (
                            <span className="flex items-center gap-1"><MapPin size={14} /> {route.distance}</span>
                        )}
                    </div>

                    {/* Per-route date pickers */}
                    <div className="flex items-center gap-3 mt-4">
                        <div className="flex-1">
                            <label className="block text-xs font-medium text-gray-600 dark:text-slate-400 mb-1">
                                From Date
                            </label>
                            <input
                                type="date"
                                value={currentAssignment.fromDate || ''}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    onFromDateChange(route.id, value);
                                    console.log('📅 Route From Date selected:', {
                                        routeId: route.id,
                                        value,
                                    });
                                }}
                                className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 px-3 py-1.5 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-xs font-medium text-gray-600 dark:text-slate-400 mb-1">
                                To Date
                            </label>
                            <input
                                type="date"
                                value={currentAssignment.toDate || ''}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    onToDateChange(route.id, value);
                                    console.log('📅 Route To Date selected:', {
                                        routeId: route.id,
                                        value,
                                    });
                                }}
                                className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 px-3 py-1.5 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-2 ml-4">
                    <div className="px-3 py-1 rounded-full bg-gray-100 dark:bg-slate-900 text-xs font-medium text-gray-600 dark:text-slate-400 border border-gray-200 dark:border-slate-700">
                        Pending Assignment
                    </div>
                    <button
                        type="button"
                        onClick={() => onViewRoute(route.id)}
                        className="px-3 py-1 text-xs font-medium rounded-lg border border-primary text-primary hover:bg-primary/10 transition-colors"
                    >
                        View
                    </button>
                </div>
            </div>

            <div className="flex gap-4 mb-4">
                <DroppableZone
                    id={`${route.id}-driver`}
                    title="Assign Driver"
                    icon={User}
                    type="driver"
                    items={assignments[route.id]?.driver ? [assignments[route.id].driver] : []}
                />
                <DroppableZone
                    id={`${route.id}-truck`}
                    title="Assign Truck"
                    icon={Truck}
                    type="truck"
                    items={assignments[route.id]?.truck ? [assignments[route.id].truck] : []}
                />
            </div>

            {/* Save button for individual route */}
            <div className="flex justify-end mt-4">
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        console.log('🔘 Save button clicked, route ID:', route.id);
                        console.log('🔘 Button disabled?', loading || !assignments[route.id]?.driver || !assignments[route.id]?.truck);
                        console.log('🔘 Loading:', loading);
                        console.log('🔘 Has driver:', !!assignments[route.id]?.driver);
                        console.log('🔘 Has truck:', !!assignments[route.id]?.truck);
                        if (!loading && assignments[route.id]?.driver && assignments[route.id]?.truck) {
                            onSaveRoute(route.id);
                        } else {
                            console.log('❌ Button click ignored - button is disabled or missing assignments');
                        }
                    }}
                    disabled={loading || !assignments[route.id]?.driver || !assignments[route.id]?.truck}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 relative z-20"
                    title={!assignments[route.id]?.driver || !assignments[route.id]?.truck ? "Please assign both driver and truck" : "Save this route schedule"}
                    type="button"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" size={16} />
                            Saving...
                        </>
                    ) : (
                        <>
                            <CalendarIcon size={16} />
                            Save Route
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

const SchedulesTables = () => {
    const [assignments, setAssignments] = useState({}); // { routeId: { driver: null, truck: null } }
    const [drivers, setDrivers] = useState(driversData); // start with mock, replace with API data
    const [trucks, setTrucks] = useState(trucksData);   // start with mock, replace with API data
    const [routes, setRoutes] = useState(routesData);   // start with mock, replace with API data
    const [customRoutes, setCustomRoutes] = useState([]); // Dynamic routes added by user
    const [nextCustomRouteId, setNextCustomRouteId] = useState(10000); // Start with high number to avoid conflicts
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    // Common cities/locations for dropdown
    const locations = [
        'Hyderabad',
        'Bangalore',
        'Chennai',
        'Mumbai',
        'Delhi',
        'Pune',
        'Kolkata',
        'Ahmedabad',
        'Jaipur',
        'Surat',
        'Lucknow',
        'Kanpur',
        'Nagpur',
        'Indore',
        'Thane',
        'Bhopal',
        'Visakhapatnam',
        'Patna',
        'Vadodara',
        'Ghaziabad'
    ];

    const findDriverById = (id) => {
        if (!id) return null;
        return (
            drivers.find(
                (d) =>
                    String(d.id) === String(id) ||
                    String(d.driverId) === String(id)
            ) || {
                id,
                name: `Driver ${id}`,
                driverId: id,
                plate: '',
            }
        );
    };

    const findTruckById = (id) => {
        if (!id) return null;
        return (
            trucks.find(
                (t) =>
                    String(t.id) === String(id) ||
                    String(t.truckNumber) === String(id) ||
                    String(t.plate) === String(id)
            ) || {
                id,
                name: `Truck ${id}`,
                plate: id,
            }
        );
    };

    // Reverse geocode function (same as RoutesTable)
    const reverseGeocode = async (lat, lng) => {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
                {
                    headers: {
                        "Accept": "application/json",
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to reverse geocode");
            }

            const data = await response.json();
            const address = data.address || {};
            return (
                address.city ||
                address.town ||
                address.village ||
                address.state ||
                data.display_name ||
                `${lat}, ${lng}`
            );
        } catch (error) {
            console.error("Reverse geocode error:", error);
            return `${lat}, ${lng}`;
        }
    };

    // Initialize assignments structure and load existing schedules from API
    React.useEffect(() => {
        const initAndLoad = async () => {
            // Load routes from backend (same approach as RoutesTable)
            let routesList = routesData;
            try {
                const resRoutes = await fetch('http://localhost:5000/routeslist');
                if (resRoutes.ok) {
                    const data = await resRoutes.json();

                    // Map routes same way as RoutesTable
                    // Filter out routes where origin and destination are the same
                    const filteredData = data.filter((item) => {
                        // Check if start and end coordinates are different
                        // Also check if coordinates are very close (within small tolerance)
                        const latDiff = Math.abs(item.start_latitude - item.end_latitude);
                        const lngDiff = Math.abs(item.start_longitude - item.end_longitude);
                        const sameCoords = latDiff < 0.0001 && lngDiff < 0.0001; // Very close coordinates (same place)
                        return !sameCoords; // Only include routes with different start and end points
                    });

                    console.log(`📊 Filtered routes: ${filteredData.length} routes with different origin/destination out of ${data.length} total routes`);

                    const initialMapped = filteredData.map((item) => ({
                        id: item.id, // Use id directly from API (same as RoutesTable)
                        originCoords: `${item.start_latitude}, ${item.start_longitude}`,
                        originAddress: `${item.start_latitude}, ${item.start_longitude}`, // Will be updated with geocoding
                        destinationCoords: `${item.end_latitude}, ${item.end_longitude}`,
                        destinationAddress: `${item.end_latitude}, ${item.end_longitude}`, // Will be updated with geocoding
                        driverEmployeeId: item.driver_employeeid,
                        file: item.upload_file,
                        // Additional fields for schedule builder
                        distance: item.distance || 'N/A',
                        time: item.time || 'N/A',
                    }));

                    setRoutes(initialMapped);
                    routesList = initialMapped;

                    // Reverse geocode addresses (same as RoutesTable)
                    // Only geocode routes that have different start and end points
                    filteredData.forEach(async (item) => {
                        const originAddress = await reverseGeocode(
                            item.start_latitude,
                            item.start_longitude
                        );
                        const destinationAddress = await reverseGeocode(
                            item.end_latitude,
                            item.end_longitude
                        );

                        // Check if addresses are the same (even if coordinates are slightly different)
                        // Normalize addresses for comparison (remove extra spaces, case insensitive)
                        const normalizedOrigin = originAddress.trim().toLowerCase();
                        const normalizedDestination = destinationAddress.trim().toLowerCase();

                        // Only update if origin and destination are different
                        if (normalizedOrigin !== normalizedDestination &&
                            originAddress !== destinationAddress) {
                            setRoutes((prev) =>
                                prev.map((route) =>
                                    route.id === item.id
                                        ? {
                                            ...route,
                                            originAddress,
                                            destinationAddress,
                                            name: `${originAddress} → ${destinationAddress}` // Build name from geocoded addresses
                                        }
                                        : route
                                )
                            );
                        } else {
                            // If geocoded addresses are the same, remove the route
                            console.warn(`⚠️ Route ${item.id} has same origin and destination (${originAddress}), removing from list`);
                            setRoutes((prev) => prev.filter(route => route.id !== item.id));
                        }
                    });
                }
            } catch (error) {
                console.error('Error fetching routes for schedule builder:', error);
            }

            const initial = {};
            routesList.forEach((route) => {
                initial[route.id] = { driver: null, truck: null, fromDate: '', toDate: '' };
            });
            setAssignments(initial);

            // Load drivers from backend (fallback to mock if it fails)
            try {
                const resDrivers = await fetch('http://localhost:5000/driveslist');
                if (resDrivers.ok) {
                    const data = await resDrivers.json();
                    const driversList = Array.isArray(data) ? data : data.data || data.drivers || [];
                    console.log('📋 Sample driver from API:', driversList[0]);
                    if (driversList[0]) {
                        console.log('📋 All driver fields:', Object.keys(driversList[0]));
                        console.log('📋 Driver field types:', Object.keys(driversList[0]).reduce((acc, key) => {
                            acc[key] = typeof driversList[0][key];
                            return acc;
                        }, {}));
                        console.log('📋 Full driver object:', JSON.stringify(driversList[0], null, 2));
                        // Check for any numeric fields that might be the integer ID
                        const numericFields = Object.keys(driversList[0]).filter(key => typeof driversList[0][key] === 'number');
                        if (numericFields.length > 0) {
                            console.log('📋 Numeric fields found (possible integer IDs):', numericFields.map(f => ({ field: f, value: driversList[0][f] })));
                        } else {
                            console.warn('⚠️ No numeric fields found in driver object - API only returns UUIDs');
                        }
                    }

                    const mappedDrivers = driversList.map((driver, index) => {
                        // Use integer ID for database (driver_id in schedules table)
                        // Check for integer ID fields first - check ALL possible fields
                        const integerId = typeof driver.driver_id === 'number' ? driver.driver_id :
                            typeof driver.driverId === 'number' ? driver.driverId :
                                typeof driver.id === 'number' ? driver.id :
                                    typeof driver.employee_id === 'number' ? driver.employee_id :
                                        typeof driver.employeeId === 'number' ? driver.employeeId :
                                            typeof driver.driver_employeeid === 'number' ? driver.driver_employeeid :
                                                null;
                        const uuidId = typeof driver.id === 'string' && driver.id.includes('-') ? driver.id : null;

                        // Warn if no integer ID found
                        if (!integerId && uuidId) {
                            console.warn(`⚠️ Driver "${driver.name || driver.driverName || index}" has UUID but no integer ID. Available fields:`, Object.keys(driver));
                        }

                        return {
                            id: integerId || uuidId || driver.id || index + 1, // Use for display/lookup
                            uuid: uuidId, // Store UUID separately if different
                            integerId: integerId, // Store integer ID for database (required)
                            name: driver.name || driver.driverName || driver.fullName || 'Unknown',
                            driverId:
                                driver.driverId ||
                                driver.driver_id ||
                                driver.id ||
                                `DRV-${String(index + 1).padStart(3, '0')}`,
                            // Store all fields for debugging
                            _raw: driver,
                        };
                    });

                    console.log('📋 Mapped drivers:', mappedDrivers.map(d => ({
                        id: d.id,
                        integerId: d.integerId,
                        uuid: d.uuid,
                        name: d.name
                    })));
                    setDrivers(mappedDrivers);
                }
            } catch (error) {
                console.error('Error fetching drivers for schedule builder:', error);
            }

            // Load trucks from backend (fallback to mock if it fails)
            try {
                const resTrucks = await fetch('http://localhost:5000/vehicles');
                if (resTrucks.ok) {
                    const vehicles = await resTrucks.json();
                    const list = Array.isArray(vehicles) ? vehicles : [vehicles];
                    console.log('🚛 Sample vehicle from API:', list[0]);

                    const mappedTrucks = list.map((vehicle, index) => {
                        // Use integer ID for database (truck_id in schedules table)
                        // Check for integer ID fields first, fallback to UUID
                        // The database expects integer, so look for numeric fields
                        const integerId = typeof vehicle.truck_id === 'number' ? vehicle.truck_id :
                            typeof vehicle.vehicle_id === 'number' ? vehicle.vehicle_id :
                                typeof vehicle.id === 'number' ? vehicle.id : null;
                        const uuidId = typeof vehicle.id === 'string' && vehicle.id.includes('-') ? vehicle.id : null;

                        return {
                            id: integerId || uuidId || vehicle.id || index + 1, // Use for display/lookup
                            uuid: uuidId, // Store UUID separately if different
                            integerId: integerId, // Store integer ID for database (required)
                            name:
                                (vehicle.make && vehicle.model
                                    ? `${vehicle.make} ${vehicle.model}`
                                    : vehicle.name) || 'Unknown Truck',
                            plate: vehicle.licenseplatenumber || vehicle.plate || vehicle.id,
                            truckNumber: vehicle.licenseplatenumber || vehicle.id,
                            // Store all fields for debugging
                            _raw: vehicle,
                        };
                    });

                    console.log('🚛 Mapped trucks:', mappedTrucks.map(t => ({
                        id: t.id,
                        integerId: t.integerId,
                        uuid: t.uuid,
                        name: t.name
                    })));
                    setTrucks(mappedTrucks);
                }
            } catch (error) {
                console.error('Error fetching trucks for schedule builder:', error);
            }

            // Load existing schedules
            try {
                const response = await fetch('http://localhost:5000/schedules');
                if (!response.ok) {
                    throw new Error(`Failed to fetch schedules: ${response.statusText}`);
                }

                const data = await response.json();
                const schedules = Array.isArray(data) ? data : data.data || [];

                setAssignments((prev) => {
                    const updated = { ...prev };

                    schedules.forEach((schedule) => {
                        // route_id from backend is numeric, convert to string for state key
                        const routeId = String(schedule.route_id);
                        if (!updated[routeId]) {
                            updated[routeId] = { driver: null, truck: null, fromDate: '', toDate: '' };
                        }

                        const driver = findDriverById(schedule.driver_id);
                        const truck = findTruckById(schedule.truck_id);

                        updated[routeId] = {
                            ...updated[routeId],
                            driver: driver || updated[routeId].driver,
                            truck: truck || updated[routeId].truck,
                        };
                    });

                    return updated;
                });
            } catch (error) {
                console.error('Error fetching schedules:', error);
            }
        };

        initAndLoad();
    }, [drivers.length, trucks.length]);

    const handleDragEnd = (event) => {
        const { active, over } = event;

        console.log('🔄 ========== DRAG AND DROP EVENT ==========');
        console.log('📦 Active (Dragged Item):', {
            id: active.id,
            data: active.data.current
        });
        console.log('🎯 Over (Drop Target):', {
            id: over?.id,
            data: over?.data
        });
        console.log('==========================================');

        if (!over) {
            console.log('❌ No drop target - drag cancelled');
            return;
        }

        // Check if it's a route box being reordered
        if (active.id.toString().startsWith('route-') || (!active.data.current?.type && over.id.toString().startsWith('route-'))) {
            console.log('📋 Route reordering detected');
            const activeId = active.id.toString().replace('route-', '');
            const overId = over.id.toString().replace('route-', '');
            
            if (activeId !== overId) {
                // Reorder routes
                const allRoutesTemp = [...routes, ...customRoutes];
                const oldIndex = allRoutesTemp.findIndex(r => String(r.id) === activeId);
                const newIndex = allRoutesTemp.findIndex(r => String(r.id) === overId);
                
                console.log('🔄 Reordering routes:', {
                    fromRoute: activeId,
                    toRoute: overId,
                    fromIndex: oldIndex,
                    toIndex: newIndex
                });
                
                if (oldIndex !== -1 && newIndex !== -1) {
                    const activeRoute = allRoutesTemp[oldIndex];
                    
                    if (activeRoute.isCustom) {
                        // Reorder custom routes
                        setCustomRoutes(prev => {
                            const newCustomRoutes = [...prev];
                            const [removed] = newCustomRoutes.splice(oldIndex - routes.length, 1);
                            newCustomRoutes.splice(newIndex - routes.length, 0, removed);
                            return newCustomRoutes;
                        });
                    } else {
                        // Reorder API routes
                        setRoutes(prev => {
                            const newRoutes = [...prev];
                            const [removed] = newRoutes.splice(oldIndex, 1);
                            newRoutes.splice(newIndex, 0, removed);
                            return newRoutes;
                        });
                    }
                }
            }
            return;
        }

        // Handle driver/truck assignment (existing logic)
        if (over && active.data.current) {
            const itemType = active.data.current.type; // 'driver' or 'truck'
            const itemData = active.data.current;
            const [routeId, slotType] = over.id.split('-'); // e.g., "R1-driver"

            console.log('🎯 Drop Target Analysis:', {
                routeId: routeId,
                slotType: slotType,
                itemType: itemType,
                match: slotType === itemType
            });

            if (slotType === itemType) {
                // Find the route to get its name
                const route = allRoutes.find(r => String(r.id) === String(routeId));
                const routeName = route?.name || route?.originAddress && route?.destinationAddress
                    ? `${route.originAddress} → ${route.destinationAddress}`
                    : `Route #${routeId}`;

                console.log('✅ ========== ASSIGNMENT SUCCESSFUL ==========');
                console.log('📍 Route Information:');
                console.log('   Route ID:', routeId);
                console.log('   Route Name:', routeName);
                console.log('   Slot Type:', slotType);
                console.log('');
                
                if (itemType === 'driver') {
                    console.log('👤 Driver Information:');
                    console.log('   Name:', itemData.name || 'Unknown');
                    console.log('   Driver ID:', itemData.driverId || itemData.id || 'N/A');
                    console.log('   ID:', itemData.id || 'N/A');
                    console.log('   Integer ID:', itemData.integerId || 'N/A');
                    console.log('   UUID:', itemData.uuid || 'N/A');
                    console.log('   Complete Data:', itemData);
                } else if (itemType === 'truck') {
                    console.log('🚛 Truck Information:');
                    console.log('   Name:', itemData.name || 'Unknown');
                    console.log('   Plate:', itemData.plate || itemData.truckNumber || 'N/A');
                    console.log('   Truck Number:', itemData.truckNumber || itemData.plate || 'N/A');
                    console.log('   ID:', itemData.id || 'N/A');
                    console.log('   Integer ID:', itemData.integerId || 'N/A');
                    console.log('   UUID:', itemData.uuid || 'N/A');
                    console.log('   Complete Data:', itemData);
                }
                console.log('');
                console.log('📦 Complete Assignment Object:', {
                    routeId: routeId,
                    routeName: routeName,
                    [slotType]: itemData
                });
                console.log('==========================================');

                setAssignments(prev => {
                    const newAssignments = {
                        ...prev,
                        [routeId]: {
                            ...prev[routeId],
                            [slotType]: itemData
                        }
                    };
                    
                    console.log('💾 Updated Assignments State:', newAssignments);
                    return newAssignments;
                });
            } else {
                console.log('❌ Type mismatch - cannot assign', itemType, 'to', slotType, 'slot');
            }
        } else {
            console.log('❌ Invalid drag operation - missing data');
        }
    };

    // Add new dynamic route box
    const handleAddRoute = () => {
        const newRouteId = `custom-${nextCustomRouteId}`;
        const newRoute = {
            id: newRouteId,
            name: `New Route ${nextCustomRouteId - 9999}`,
            originAddress: 'Select Origin',
            destinationAddress: 'Select Destination',
            originCoords: '',
            destinationCoords: '',
            distance: 'N/A',
            time: 'N/A',
            isCustom: true, // Mark as custom route
        };

        setCustomRoutes(prev => [...prev, newRoute]);
        setAssignments(prev => ({
            ...prev,
            [newRouteId]: { driver: null, truck: null, fromDate: '', toDate: '' }
        }));
        setNextCustomRouteId(prev => prev + 1);
    };

    // Handle location change for From dropdown
    const handleFromLocationChange = (routeId, location) => {
        // Check if it's a custom route first
        const customRoute = customRoutes.find(r => String(r.id) === String(routeId));
        
        if (customRoute) {
            setCustomRoutes(prev => prev.map(r => 
                r.id === routeId 
                    ? { ...r, originAddress: location, name: `${location} → ${r.destinationAddress || 'Select Destination'}` }
                    : r
            ));
        } else {
            setRoutes(prev => prev.map(r => 
                String(r.id) === String(routeId)
                    ? { ...r, originAddress: location, name: `${location} → ${r.destinationAddress || 'Select Destination'}` }
                    : r
            ));
        }
    };

    // Handle location change for To dropdown
    const handleToLocationChange = (routeId, location) => {
        // Check if it's a custom route first
        const customRoute = customRoutes.find(r => String(r.id) === String(routeId));
        
        if (customRoute) {
            setCustomRoutes(prev => prev.map(r => 
                r.id === routeId 
                    ? { ...r, destinationAddress: location, name: `${r.originAddress || 'Select Origin'} → ${location}` }
                    : r
            ));
        } else {
            setRoutes(prev => prev.map(r => 
                String(r.id) === String(routeId)
                    ? { ...r, destinationAddress: location, name: `${r.originAddress || 'Select Origin'} → ${location}` }
                    : r
            ));
        }
    };

    // Per-route date change handlers
    const handleFromDateChange = (routeId, date) => {
        setAssignments(prev => ({
            ...prev,
            [routeId]: {
                ...(prev[routeId] || { driver: null, truck: null }),
                fromDate: date,
                toDate: prev[routeId]?.toDate || '',
            },
        }));
    };

    const handleToDateChange = (routeId, date) => {
        setAssignments(prev => ({
            ...prev,
            [routeId]: {
                ...(prev[routeId] || { driver: null, truck: null }),
                fromDate: prev[routeId]?.fromDate || '',
                toDate: date,
            },
        }));
    };

    // Delete route box (for all routes)
    const handleDeleteRoute = (routeId, e) => {
        // Prevent event propagation
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        console.log('🗑️ Deleting route:', routeId);
        
        // Check if it's a custom route first
        const customRoute = customRoutes.find(r => String(r.id) === String(routeId));
        
        if (customRoute) {
            console.log('🗑️ Removing custom route:', routeId);
            // Remove from custom routes
            setCustomRoutes(prev => prev.filter(r => String(r.id) !== String(routeId)));
        } else {
            console.log('🗑️ Removing API route:', routeId);
            // For API routes, remove from display (hide them)
            setRoutes(prev => prev.filter(r => String(r.id) !== String(routeId)));
        }
        
        // Remove assignments for this route
        setAssignments(prev => {
            const updated = { ...prev };
            delete updated[routeId];
            return updated;
        });
    };

    // View / inspect a single route - log all data and navigate to details page
    const handleViewRoute = (routeId) => {
        const route = allRoutes.find(r => String(r.id) === String(routeId));
        const assignment = assignments[routeId] || {};

        const routeName =
            route?.name ||
            (route?.originAddress && route?.destinationAddress
                ? `${route.originAddress} → ${route.destinationAddress}`
                : `Route #${routeId}`);

        const payload = {
            routeId,
            routeName,
            originAddress: route?.originAddress || '',
            destinationAddress: route?.destinationAddress || '',
            time: route?.time || '',
            distance: route?.distance || '',
            fromDate: assignment.fromDate || '',
            toDate: assignment.toDate || '',
            driver: assignment.driver || null,
            truck: assignment.truck || null,
        };

        console.log('📄 Route view data:', payload);
        navigate('/route-details', { state: payload });
    };

    // Save individual route
    const handleSaveSingleRoute = async (routeId) => {
        console.log('💾 Save button clicked for route:', routeId);
        console.log('📋 Current assignments:', assignments);
        console.log('📋 All routes:', allRoutes);
        
        const assignment = assignments[routeId];
        console.log('📦 Assignment for route:', assignment);
        
        if (!assignment || !assignment.driver || !assignment.truck) {
            console.log('❌ Validation failed: Missing driver or truck');
            setError(`Route ${routeId}: Please assign both driver and truck before saving.`);
            setSuccess(false);
            setTimeout(() => setError(null), 3000);
            return;
        }

        const route = allRoutes.find(r => String(r.id) === String(routeId));
        console.log('📍 Route found:', route);
        
        // Validate that route has origin and destination cities
        if (!route || !route.originAddress || !route.destinationAddress || 
            route.originAddress === 'Select Origin' || route.destinationAddress === 'Select Destination') {
            console.log('❌ Validation failed: Missing origin or destination cities');
            console.log('   Origin:', route?.originAddress);
            console.log('   Destination:', route?.destinationAddress);
            setError(`Please select both origin and destination cities before saving.`);
            setSuccess(false);
            setTimeout(() => setError(null), 3000);
            return;
        }

        console.log('✅ All validations passed, calling API...');
        setLoading(true);
        setError(null);
        setSuccess(false);
        setSuccessMessage('');

        try {
            // Build route name
            let routeName = `Route #${routeId}`;
            if (route) {
                if (route.name) {
                    routeName = route.name;
                } else if (route.originAddress && route.destinationAddress) {
                    routeName = `${route.originAddress} → ${route.destinationAddress}`;
                }
            }

            // Get driver and truck information
            const driverName = assignment.driver.name || 'Unknown Driver';
            const driverIdValue = assignment.driver.driverId || assignment.driver.id || '';
            const truckName = assignment.truck.name || 'Unknown Truck';
            const truckNumber = assignment.truck.plate || assignment.truck.truckNumber || '';
            const fromCity = route?.originAddress || 'Unknown';
            const toCity = route?.destinationAddress || 'Unknown';

            // Prepare payload for /logistics API
            const logisticsPayload = {
                driver_name: driverName,
                driver_id: driverIdValue,
                truck_name: truckName,
                truck_number: truckNumber,
                from_city: fromCity,
                to_city: toCity,
                fromdate: assignment.fromDate || '',
                todate: assignment.toDate || '',
            };

            // Log dates specifically before full payload
            console.log('📅 Logistics dates:', {
                fromdate: logisticsPayload.fromdate,
                todate: logisticsPayload.todate,
            });
            console.log(`📤 Saving route to /logistics API:`, logisticsPayload);
            console.log(`📍 Route: ${fromCity} → ${toCity}`);
            console.log(`👤 Driver: ${driverName} (${driverIdValue})`);
            console.log(`🚛 Truck: ${truckName} (${truckNumber})`);
            console.log(`🌐 Making API call to: http://localhost:5000/logistics`);

            const response = await fetch('http://localhost:5000/logistics', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(logisticsPayload),
            });

            const result = await response.json();

            console.log('📥 Response from /logistics API:', result);

            if (!response.ok) {
                const errorMsg = result.message || result.error || `HTTP ${response.status}: ${response.statusText || 'Internal server error'}`;
                throw new Error(errorMsg);
            }

            if (result.success) {
                setSuccess(true);
                const successMsg = result.data 
                    ? `Route saved successfully! ID: ${result.data.id}, ${result.data.from_city} → ${result.data.to_city}`
                    : `Schedule saved successfully for ${routeName}!`;
                setSuccessMessage(successMsg);
                setError(null);
                
                console.log('✅ Route saved successfully:', result.data);

                // Refresh schedules
                try {
                    const refreshResponse = await fetch('http://localhost:5000/schedules');
                    if (refreshResponse.ok) {
                        const refreshData = await refreshResponse.json();
                        const schedules = Array.isArray(refreshData) ? refreshData : refreshData.data || [];

                        setAssignments((prev) => {
                            const updated = { ...prev };

                            schedules.forEach((schedule) => {
                                const schedRouteId = String(schedule.route_id);
                                if (!updated[schedRouteId]) {
                                    updated[schedRouteId] = { driver: null, truck: null };
                                }

                                const driver = findDriverById(schedule.driver_id);
                                const truck = findTruckById(schedule.truck_id);

                                updated[schedRouteId] = {
                                    driver: driver || updated[schedRouteId].driver,
                                    truck: truck || updated[schedRouteId].truck,
                                };
                            });

                            return updated;
                        });
                    }
                } catch (error) {
                    console.error('Error refreshing schedules:', error);
                }

                setTimeout(() => {
                    setSuccess(false);
                }, 2000);
            } else {
                const errorMsg = result.message || result.error || 'Failed to save schedule';
                throw new Error(errorMsg);
            }
        } catch (error) {
            const routeName = route?.name || `Route #${routeId}`;
            setError(`${routeName}: ${error.message || 'Network error'}`);
            setSuccess(false);
            setTimeout(() => setError(null), 5000);
        } finally {
            setLoading(false);
        }
    };

    // Combine API routes and custom routes
    const allRoutes = [...routes, ...customRoutes];

    const buildSchedulesPayload = () => {
        const schedules = [];
        const skippedRoutes = []; // Track routes skipped due to UUID IDs

        Object.entries(assignments).forEach(([routeId, value]) => {
            if (value.driver && value.truck) {
                // Skip custom routes (they don't have numeric route_id for database)
                const currentRoute = allRoutes.find(r => String(r.id) === String(routeId));
                if (currentRoute && currentRoute.isCustom) {
                    skippedRoutes.push({
                        route: currentRoute.name || `Route ${routeId}`,
                        reason: 'Custom route - cannot save to database without numeric route_id'
                    });
                    return; // Skip custom routes
                }

                // Use integer ID for database if available, else use the id field
                // Database expects integer, so prioritize integerId
                let driverId = value.driver.integerId !== null && value.driver.integerId !== undefined
                    ? value.driver.integerId
                    : value.driver.id;
                let truckId = value.truck.integerId !== null && value.truck.integerId !== undefined
                    ? value.truck.integerId
                    : value.truck.id;

                // Check if IDs are UUIDs - if so, we'll try to send them anyway
                // The backend should handle UUID to integer conversion
                const isDriverUuid = typeof driverId === 'string' && driverId.includes('-');
                const isTruckUuid = typeof truckId === 'string' && truckId.includes('-');

                if (isDriverUuid || isTruckUuid) {
                    const routeForWarning = allRoutes.find(r => String(r.id) === String(routeId));
                    const routeName = routeForWarning?.name || routeForWarning?.originAddress && routeForWarning?.destinationAddress
                        ? `${routeForWarning.originAddress} → ${routeForWarning.destinationAddress}`
                        : `Route #${routeId}`;

                    if (isDriverUuid) {
                        console.warn(`⚠️ Driver ID is UUID (${driverId}). Will attempt to send to backend - backend should convert to integer.`, {
                            route: routeName,
                            driver: value.driver,
                            availableFields: value.driver._raw ? Object.keys(value.driver._raw) : []
                        });
                    }
                    if (isTruckUuid) {
                        console.warn(`⚠️ Truck ID is UUID (${truckId}). Will attempt to send to backend - backend should convert to integer.`, {
                            route: routeName,
                            truck: value.truck,
                            availableFields: value.truck._raw ? Object.keys(value.truck._raw) : []
                        });
                    }
                    // Continue - let backend handle UUID conversion
                    // If backend can't handle it, it will return an error which we'll catch
                }

                // Convert routeId to integer (backend expects integer, not string)
                const numericRouteId = parseInt(routeId, 10);

                // Find the route to include its name for better error messages
                // Try multiple ways to find the route
                const routeForName = allRoutes.find(r => {
                    const rId = r.id;
                    return String(rId) === String(routeId) ||
                        rId === numericRouteId ||
                        String(rId) === String(numericRouteId);
                });

                // Build route name with fallbacks - use same structure as RoutesTable
                let routeName = `Route #${numericRouteId}`;
                if (routeForName) {
                    // Use name if available, else use originAddress → destinationAddress (same as RoutesTable)
                    if (routeForName.name) {
                        routeName = routeForName.name;
                    } else if (routeForName.originAddress && routeForName.destinationAddress &&
                        !routeForName.originAddress.includes('Unknown') &&
                        !routeForName.destinationAddress.includes('Unknown') &&
                        routeForName.originAddress !== routeForName.originCoords &&
                        routeForName.destinationAddress !== routeForName.destinationCoords) {
                        routeName = `${routeForName.originAddress} → ${routeForName.destinationAddress}`;
                    } else if (routeForName.origin && routeForName.destination &&
                        routeForName.origin !== 'Unknown' && routeForName.destination !== 'Unknown') {
                        routeName = `${routeForName.origin} → ${routeForName.destination}`;
                    } else if (routeForName.originAddress && !routeForName.originAddress.includes('Unknown')) {
                        routeName = `Route from ${routeForName.originAddress}`;
                    } else if (routeForName.destinationAddress && !routeForName.destinationAddress.includes('Unknown')) {
                        routeName = `Route to ${routeForName.destinationAddress}`;
                    } else {
                        routeName = `Route #${routeForName.id || numericRouteId}`;
                    }
                }

                schedules.push({
                    route_id: numericRouteId, // Send as integer, not string
                    driver_id: driverId,
                    truck_id: truckId,
                    schedule_date: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
                    status: 'Published',
                    routeName: routeName, // Store route name for error messages
                    routeIdString: routeId, // Store original route ID string for lookup
                    route: routeForName, // Store full route object for reference
                });
            }
        });

        // If any routes were skipped, log them
        if (skippedRoutes.length > 0) {
            console.warn('⚠️ Skipped routes due to UUID IDs:', skippedRoutes);
        }

        return { schedules, skippedRoutes };
    };

    const handlePublishSchedule = async () => {
        const { schedules, skippedRoutes } = buildSchedulesPayload();

        if (schedules.length === 0) {
            if (skippedRoutes.length > 0) {
                const skippedMessages = skippedRoutes.map(s => `${s.route}: ${s.reason}`).join('; ');
                setError(`Cannot save schedules: All routes have UUID IDs but database requires integer IDs. ${skippedMessages}. 
                
Please check the browser console (F12) for "📋 All driver fields" and "📋 Driver field types" to see what fields the API returns. 
                
The backend API needs to either:
1. Return integer driver_id and truck_id fields (separate from UUID id), OR
2. Accept UUIDs and convert them to integers internally.`);
            } else {
                setError('No routes with both driver and truck assigned.');
            }
            setSuccess(false);
            return;
        }

        // Warn about skipped routes
        if (skippedRoutes.length > 0) {
            console.warn(`⚠️ ${skippedRoutes.length} route(s) skipped due to UUID IDs. Only ${schedules.length} route(s) will be saved.`);
        }

        setLoading(true);
        setError(null);
        setSuccess(false);
        setSuccessMessage('');

        console.log('🚀 Starting to save schedules:', {
            totalSchedules: schedules.length,
            schedules: schedules.map(s => ({
                route_id: s.route_id,
                routeName: s.routeName,
                driver_id: s.driver_id,
                truck_id: s.truck_id,
                schedule_date: s.schedule_date,
                status: s.status
            })),
            availableRoutes: allRoutes.length,
            routes: allRoutes.map(r => ({ id: r.id, name: r.name }))
        });

        // Publish each schedule individually
        let successCount = 0;
        let errorCount = 0;
        const errors = [];
        const successfulRoutes = [];

        for (const scheduleData of schedules) {
            try {
                // Use stored route name from payload, or try to find it - avoid "Unknown → Unknown"
                let routeName = scheduleData.routeName;
                if (!routeName || routeName.includes('Unknown')) {
                    // Try to use stored route object first
                    if (scheduleData.route) {
                        const route = scheduleData.route;
                        if (route.name && !route.name.includes('Unknown')) {
                            routeName = route.name;
                        } else if (route.originAddress && route.destinationAddress &&
                            !route.originAddress.includes('Unknown') &&
                            !route.destinationAddress.includes('Unknown') &&
                            route.originAddress !== route.originCoords &&
                            route.destinationAddress !== route.destinationCoords) {
                            routeName = `${route.originAddress} → ${route.destinationAddress}`;
                        } else if (route.origin && route.destination &&
                            route.origin !== 'Unknown' && route.destination !== 'Unknown') {
                            routeName = `${route.origin} → ${route.destination}`;
                        } else if (route.originAddress && !route.originAddress.includes('Unknown')) {
                            routeName = `Route from ${route.originAddress}`;
                        } else if (route.destinationAddress && !route.destinationAddress.includes('Unknown')) {
                            routeName = `Route to ${route.destinationAddress}`;
                        } else {
                            routeName = `Route #${route.id || scheduleData.route_id}`;
                        }
                    } else {
                        // Fallback to finding route in routes array
                        const route = routes.find(r => {
                            const rId = r.id;
                            return String(rId) === String(scheduleData.route_id) ||
                                rId === scheduleData.route_id ||
                                String(rId) === String(scheduleData.routeIdString);
                        });
                        if (route) {
                            if (route.name && !route.name.includes('Unknown')) {
                                routeName = route.name;
                            } else if (route.originAddress && route.destinationAddress &&
                                !route.originAddress.includes('Unknown') &&
                                !route.destinationAddress.includes('Unknown') &&
                                route.originAddress !== route.originCoords &&
                                route.destinationAddress !== route.destinationCoords) {
                                routeName = `${route.originAddress} → ${route.destinationAddress}`;
                            } else if (route.origin && route.destination &&
                                route.origin !== 'Unknown' && route.destination !== 'Unknown') {
                                routeName = `${route.origin} → ${route.destination}`;
                            } else if (route.originAddress && !route.originAddress.includes('Unknown')) {
                                routeName = `Route from ${route.originAddress}`;
                            } else if (route.destinationAddress && !route.destinationAddress.includes('Unknown')) {
                                routeName = `Route to ${route.destinationAddress}`;
                            } else {
                                routeName = `Route #${route.id || scheduleData.route_id}`;
                            }
                        } else {
                            routeName = `Route #${scheduleData.route_id}`;
                        }
                    }
                }

                // Prepare payload without routeName (backend doesn't need it)
                const payload = {
                    route_id: scheduleData.route_id,
                    driver_id: scheduleData.driver_id,
                    truck_id: scheduleData.truck_id,
                    schedule_date: scheduleData.schedule_date,
                    status: scheduleData.status || 'Pending',
                };

                // Validate payload before sending
                if (!payload.route_id || !payload.driver_id || !payload.truck_id) {
                    throw new Error(`Missing required fields: route_id=${payload.route_id}, driver_id=${payload.driver_id}, truck_id=${payload.truck_id}`);
                }

                // Ensure route_id is integer (required)
                if (typeof payload.route_id !== 'number') {
                    payload.route_id = parseInt(payload.route_id, 10);
                    if (isNaN(payload.route_id)) {
                        throw new Error(`Invalid route_id: must be a number, got ${scheduleData.route_id}`);
                    }
                }

                // For driver_id and truck_id: if they're UUIDs, send them as-is
                // Backend should handle UUID to integer conversion
                // Only validate that they exist, not that they're numbers
                if (!payload.driver_id) {
                    throw new Error(`Missing driver_id`);
                }
                if (!payload.truck_id) {
                    throw new Error(`Missing truck_id`);
                }

                // Log if sending UUIDs (for debugging)
                if (typeof payload.driver_id === 'string' && payload.driver_id.includes('-')) {
                    console.log(`📤 Sending UUID driver_id: ${payload.driver_id} - backend should convert to integer`);
                }
                if (typeof payload.truck_id === 'string' && payload.truck_id.includes('-')) {
                    console.log(`📤 Sending UUID truck_id: ${payload.truck_id} - backend should convert to integer`);
                }

                console.log(`📤 Saving schedule for ${routeName}:`, {
                    payload: payload,
                    routeInfo: scheduleData.route,
                    routeIdType: typeof payload.route_id,
                    driverIdType: typeof payload.driver_id,
                    truckIdType: typeof payload.truck_id
                });

                const response = await fetch('http://localhost:5000/addschedules', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });

                const result = await response.json();

                console.log(`📥 Response for ${routeName}:`, {
                    status: response.status,
                    statusText: response.statusText,
                    ok: response.ok,
                    result: result
                });

                // Follow same pattern as AddDriverModal: check response.ok first
                if (!response.ok) {
                    const errorMsg = result.message ||
                        result.error ||
                        (typeof result.error === 'object' ? JSON.stringify(result.error) : result.error) ||
                        `HTTP ${response.status}: ${response.statusText || 'Internal server error'}`;
                    throw new Error(errorMsg);
                }

                // Check result.success (same as driver API pattern)
                if (result.success) {
                    successCount++;
                    successfulRoutes.push(routeName);
                    console.log(`✅ Schedule saved successfully for ${routeName}:`, result.data);
                } else {
                    const errorMsg = result.message || result.error || 'Failed to save schedule';
                    throw new Error(errorMsg);
                }
            } catch (error) {
                errorCount++;
                const routeName = scheduleData.routeName || `Route ${scheduleData.route_id}`;
                // Extract error message (same pattern as AddDriverModal)
                const errorMsg = error.message || 'Network error';
                errors.push(`${routeName}: ${errorMsg}`);
                console.error(`❌ Error saving schedule for ${routeName}:`, {
                    error: error.message,
                    scheduleData: scheduleData,
                    routeName: routeName
                });
            }
        }

        setLoading(false);

        // Show results to user (same pattern as AddDriverModal)
        if (errorCount === 0) {
            setSuccess(true);
            setSuccessMessage(`Schedule saved successfully! ${successCount} schedule(s) created.`);
            setError(null);

            // Reload schedules to show updated data (similar to onDriverAdded callback)
            const refreshSchedules = async () => {
                try {
                    const response = await fetch('http://localhost:5000/schedules');
                    if (response.ok) {
                        const data = await response.json();
                        const schedules = Array.isArray(data) ? data : data.data || [];

                        setAssignments((prev) => {
                            const updated = { ...prev };

                            schedules.forEach((schedule) => {
                                const routeId = String(schedule.route_id);
                                if (!updated[routeId]) {
                                    updated[routeId] = { driver: null, truck: null, fromDate: '', toDate: '' };
                                }

                                const driver = findDriverById(schedule.driver_id);
                                const truck = findTruckById(schedule.truck_id);

                                updated[routeId] = {
                                    ...updated[routeId],
                                    driver: driver || updated[routeId].driver,
                                    truck: truck || updated[routeId].truck,
                                };
                            });

                            return updated;
                        });
                    }
                } catch (error) {
                    console.error('Error refreshing schedules:', error);
                }
            };

            // Refresh immediately (like onDriverAdded callback)
            refreshSchedules();

            // Hide success message after 2 seconds (same as AddDriverModal)
            setTimeout(() => {
                setSuccess(false);
            }, 2000);
        } else if (successCount > 0) {
            setError(`Partially successful: ${successCount} schedule(s) created, ${errorCount} failed. ${errors.length > 0 ? `Errors: ${errors.join(', ')}` : ''}`);
            setSuccess(false);
        } else {
            setError(`Failed to save schedule(s). ${errors.length > 0 ? `Errors: ${errors.join(', ')}` : 'Please try again.'}`);
            setSuccess(false);
        }
    };

    return (
        <DndContext onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
                {/* Resources Sidebar */}
                <div className="lg:col-span-1 space-y-6 overflow-y-auto pr-2">
                    {/* Drivers List */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-4 shadow-sm transition-colors duration-200">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-slate-200 mb-4 flex items-center gap-2">
                            <User size={16} className="text-blue-500" />
                            Available Drivers
                        </h3>
                        <div className="space-y-2">
                            {drivers.map(driver => (
                                <DraggableItem key={driver.id} id={`driver-${driver.id}`} type="driver" data={driver} />
                            ))}
                        </div>
                    </div>

                    {/* Trucks List */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-4 shadow-sm transition-colors duration-200">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-slate-200 mb-4 flex items-center gap-2">
                            <Truck size={16} className="text-emerald-500" />
                            Available Trucks
                        </h3>
                        <div className="space-y-2">
                            {trucks.map(truck => (
                                <DraggableItem key={truck.id} id={`truck-${truck.id}`} type="truck" data={truck} />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Schedule Board */}
                <div className="lg:col-span-2 space-y-4 overflow-y-auto">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Route Schedule</h2>
                    </div>

                    {/* Success/Error Messages */}
                    {error && (
                        <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-lg text-sm">
                            {successMessage}
                        </div>
                    )}

                    <SortableContext 
                        items={allRoutes.map(r => `route-${r.id}`)}
                        strategy={verticalListSortingStrategy}
                    >
                        {allRoutes.map(route => (
                            <DraggableRouteBox
                                key={route.id}
                                route={route}
                                assignments={assignments}
                                locations={locations}
                                onFromLocationChange={handleFromLocationChange}
                                onToLocationChange={handleToLocationChange}
                                onViewRoute={handleViewRoute}
                                onFromDateChange={handleFromDateChange}
                                onToDateChange={handleToDateChange}
                                onDeleteRoute={handleDeleteRoute}
                                onSaveRoute={handleSaveSingleRoute}
                                loading={loading}
                                DroppableZone={DroppableZone}
                            />
                        ))}
                    </SortableContext>
                </div>
            </div>
        </DndContext>
    );
};

export default SchedulesTables;
