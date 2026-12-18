import './dashboard.css';
import userSvg from '../../assets/svgs/user.svg';
import plusSvg from '../../assets/svgs/plus.svg';
import editSvg from '../../assets/edit.png';
import deleteSvg from '../../assets/delete.png';
import api from '../../api/api.ts';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Dashboard() {
    const [userData, setUserData] = useState({});
    const [taskData, setTaskData] = useState([]);
    const [profileOpen, setProfileOpen] = useState(false);
    const [modal, setModal] = useState(null);
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [taskDone, setTaskDone] = useState(false);
    const [taskId, setTaskId] = useState('');
    const [errMsg, setErrMsg] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchTasks() {
            try {
                const response = await api.get('/tasks');
                setUserData(response.data.user || {});
                setTaskData(response.data.data || []);
            } catch {
                navigate('/login');
            } finally {
                setLoading(false);
            }
        }

        fetchTasks();
    }, [navigate, refreshKey]);

    function openAddTask() {
        setTaskTitle('');
        setTaskDescription('');
        setTaskDone(false);
        setErrMsg(null);
        setModal('add');
    }

    function openEditTask(task) {
        setTaskId(task._id);
        setTaskTitle(task.title);
        setTaskDescription(task.description);
        setTaskDone(task.isDone);
        setErrMsg(null);
        setModal('edit');
    }

    function closeModal() {
        if (!saving) {
            setModal(null);
            setErrMsg(null);
        }
    }

    function userLogout() {
        localStorage.removeItem('token');
        navigate('/login');
    }

    async function submitTask(event) {
        event.preventDefault();
        setSaving(true);
        setErrMsg(null);

        try {
            if (modal === 'edit') {
                await api.patch(`/tasks/${taskId}`, {
                    title: taskTitle,
                    description: taskDescription,
                    isDone: taskDone,
                });
            } else {
                await api.post('/tasks', {
                    title: taskTitle,
                    description: taskDescription,
                });
            }
            setModal(null);
            setRefreshKey((key) => key + 1);
        } catch (error) {
            setErrMsg(error.response?.data?.message || 'We could not save this task. Please try again.');
        } finally {
            setSaving(false);
        }
    }

    async function deleteTask(id) {
        try {
            await api.delete(`/tasks/${id}`);
            setRefreshKey((key) => key + 1);
        } catch (error) {
            setErrMsg(error.response?.data?.message || 'We could not delete this task. Please try again.');
        }
    }

    const completedCount = taskData.filter((task) => task.isDone).length;
    const pendingCount = taskData.length - completedCount;
    const progress = taskData.length ? Math.round((completedCount / taskData.length) * 100) : 0;

    return (
        <main className="dashboard-page">
            <header className="dashboard-header">
                <Link className="dashboard-brand" to="/">
                    <span className="dashboard-brand-mark" aria-hidden="true">✓</span>
                    TaskFlow
                </Link>
                <div className="dashboard-header-actions">
                    <span className="dashboard-header-label">Your workspace</span>
                    <button
                        className="dashboard-profile-trigger"
                        type="button"
                        aria-expanded={profileOpen}
                        aria-label="Open account menu"
                        onClick={() => setProfileOpen((open) => !open)}
                    >
                        <img src={userSvg} alt="" />
                        <span>{userData.name || 'My account'}</span>
                        <span className="dashboard-chevron" aria-hidden="true">⌄</span>
                    </button>
                    {profileOpen && (
                        <div className="dashboard-profile-menu">
                            <strong>{userData.name || 'Your account'}</strong>
                            <span>{userData.email}</span>
                            <button type="button" onClick={userLogout}>Sign out</button>
                        </div>
                    )}
                </div>
            </header>

            <div className="dashboard-content">
                <section className="dashboard-welcome">
                    <div>
                        <span className="dashboard-eyebrow">YOUR TASK SPACE</span>
                        <h1>Good to see you{userData.name ? `, ${userData.name}` : ''}.</h1>
                        <p>A little progress each day adds up. What would you like to move forward?</p>
                    </div>
                    <button className="dashboard-primary-button" type="button" onClick={openAddTask}>
                        <img src={plusSvg} alt="" />
                        Create a task
                    </button>
                </section>

                <section className="dashboard-summary" aria-label="Task summary">
                    <article className="dashboard-summary-card">
                        <span className="summary-icon summary-icon--total" aria-hidden="true">▦</span>
                        <div><span className="summary-label">All tasks</span><strong>{taskData.length}</strong></div>
                    </article>
                    <article className="dashboard-summary-card">
                        <span className="summary-icon summary-icon--done" aria-hidden="true">✓</span>
                        <div><span className="summary-label">Completed</span><strong>{completedCount}</strong></div>
                    </article>
                    <article className="dashboard-summary-card">
                        <span className="summary-icon summary-icon--pending" aria-hidden="true">◷</span>
                        <div><span className="summary-label">In progress</span><strong>{pendingCount}</strong></div>
                    </article>
                </section>

                <section className="dashboard-tasks-section" aria-labelledby="tasks-heading">
                    <div className="dashboard-section-heading">
                        <div>
                            <h2 id="tasks-heading">Your tasks</h2>
                            <p>Keep your next steps simple and clear.</p>
                        </div>
                        {taskData.length > 0 && (
                            <div className="dashboard-progress" aria-label={`${progress}% of tasks completed`}>
                                <span>{progress}% complete</span>
                                <div className="dashboard-progress-track">
                                    <div className="dashboard-progress-fill" style={{ width: `${progress}%` }} />
                                </div>
                            </div>
                        )}
                    </div>

                    {errMsg && !modal && <p className="dashboard-error" role="alert">{errMsg}</p>}

                    {loading ? (
                        <div className="dashboard-empty-state" role="status">Loading your tasks…</div>
                    ) : taskData.length === 0 ? (
                        <div className="dashboard-empty-state">
                            <span className="dashboard-empty-icon" aria-hidden="true">✓</span>
                            <h3>A fresh start</h3>
                            <p>Your task list is clear. Add a task to get your day moving.</p>
                            <button className="dashboard-primary-button" type="button" onClick={openAddTask}>
                                <img src={plusSvg} alt="" />
                                Add your first task
                            </button>
                        </div>
                    ) : (
                        <div className="dashboard-task-grid">
                            {taskData.map((task) => (
                                <article className={`task-card${task.isDone ? ' task-card--done' : ''}`} key={task._id}>
                                    <div className="task-card-topline">
                                        <span className={`task-status${task.isDone ? ' task-status--done' : ''}`}>
                                            <span aria-hidden="true">{task.isDone ? '✓' : '•'}</span>
                                            {task.isDone ? 'Completed' : 'In progress'}
                                        </span>
                                        <span className="task-card-date">
                                            {task.updatedAt ? new Date(task.updatedAt).toLocaleDateString() : ''}
                                        </span>
                                    </div>
                                    <h3>{task.title}</h3>
                                    <p className="task-card-description">{task.description}</p>
                                    <div className="task-card-actions">
                                        <button type="button" className="task-action task-action--edit" onClick={() => openEditTask(task)}>
                                            <img src={editSvg} alt="" />
                                            Edit
                                        </button>
                                        <button type="button" className="task-action task-action--delete" onClick={() => deleteTask(task._id)}>
                                            <img src={deleteSvg} alt="" />
                                            Delete
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            {modal && (
                <div className="task-modal-backdrop" onMouseDown={(event) => {
                    if (event.target === event.currentTarget) closeModal();
                }}>
                    <section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="task-modal-title">
                        <button className="task-modal-close" type="button" aria-label="Close dialog" onClick={closeModal}>×</button>
                        <span className="dashboard-eyebrow">{modal === 'edit' ? 'UPDATE YOUR TASK' : 'MAKE A PLAN'}</span>
                        <h2 id="task-modal-title">{modal === 'edit' ? 'Edit task' : 'Create a task'}</h2>
                        <p className="task-modal-intro">Give yourself a clear next step to focus on.</p>
                        <form onSubmit={submitTask}>
                            <div className="task-form-field">
                                <label htmlFor="task-title">Task name</label>
                                <input
                                    id="task-title"
                                    type="text"
                                    placeholder="e.g. Plan the project kickoff"
                                    value={taskTitle}
                                    onChange={(event) => setTaskTitle(event.target.value)}
                                    minLength="3"
                                    maxLength="20"
                                    required
                                />
                            </div>
                            <div className="task-form-field">
                                <label htmlFor="task-description">Description</label>
                                <textarea
                                    id="task-description"
                                    placeholder="Add a few details to help you get started"
                                    value={taskDescription}
                                    onChange={(event) => setTaskDescription(event.target.value)}
                                    minLength="3"
                                    maxLength="100"
                                    rows="3"
                                    required
                                />
                            </div>
                            {modal === 'edit' && (
                                <label className="task-completed-toggle">
                                    <input type="checkbox" checked={taskDone} onChange={(event) => setTaskDone(event.target.checked)} />
                                    Mark this task as completed
                                </label>
                            )}
                            {errMsg && <p className="dashboard-error" role="alert">{errMsg}</p>}
                            <div className="task-modal-actions">
                                <button className="task-modal-cancel" type="button" onClick={closeModal} disabled={saving}>Cancel</button>
                                <button className="dashboard-primary-button" type="submit" disabled={saving}>
                                    {saving ? 'Saving…' : modal === 'edit' ? 'Save changes' : 'Create task'}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}
        </main>
    );
}

export default Dashboard;
